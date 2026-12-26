// Accounts, syncing and offline storage. app.js talks to the small "db" and "user" objects made here.
{
const cfg = window.BADGE_CONFIG || {}, live = !!(cfg.firebase?.apiKey && cfg.firebase?.projectId), $ = i => document.getElementById(i), F = window.FB, BOOK = window.BOOK.id;
let auth, fs;
if (live) {
  const app = F.initializeApp(cfg.firebase);
  auth = F.initializeAuth(app, {persistence: [F.indexedDBLocalPersistence, F.browserLocalPersistence]});
  if (cfg.testAuth) F.connectAuthEmulator(auth, cfg.testAuth, {disableWarnings: true});
  // Firestore keeps its own copy on the device: it opens with no signal and sends waiting changes later.
  fs = F.initializeFirestore(app, {ignoreUndefinedProperties: true, localCache: F.persistentLocalCache({tabManager: F.persistentMultipleTabManager()})});
}
let uid = null, docs = {}, listeners = [], loaded = false, isOwner = false, profileDoc = {}, stops = [];
const read = k => { try { return JSON.parse(localStorage.getItem(k)) || {} } catch { return {} } };
const store = (k, v) => { try { localStorage.setItem(k, v); return localStorage.getItem(k) === v } catch { return false } };
const wait = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]);
const priv = () => 'data/users/' + uid, hidden = () => docs[priv() + '/settings']?.hidden || [];
const under = c => Object.keys(docs).filter(k => k.startsWith(c + '/') && !k.slice(c.length + 1).includes('/'));
const snap = c => ({docs: under(c).map(k => ({id: k.slice(c.length + 1), exists: true, data: () => docs[k]})).filter(d => c !== 'members' || !hidden().includes(d.id)), metadata: {fromCache: false}});
const fire = () => { if (loaded) for (const [c, f] of listeners) f(snap(c)) };
const note = t => { $('net').textContent = t || ''; $('net').hidden = !t };
const signal = () => { if (live && loaded) note(navigator.onLine ? '' : 'No connection. Your changes are saved on this device and will sync by themselves.') };
addEventListener('online', signal); addEventListener('offline', signal);

// Words masked in names, About me, posts and shared lines.
const WORDS = /\b(fuck|fucking|shit|bitch|cunt|whore|slut)\b/gi, clean = t => String(t || '').replace(WORDS, '***');
// Where things live: my private items, my season board (what the club sees), my profile.
const itemRef = i => F.doc(fs, 'users', uid, 'books', i === 'settings' ? 'all' : BOOK, 'items', i);
const boardRef = () => F.doc(fs, 'books', BOOK, 'boards', uid), memberRef = () => F.doc(fs, 'members', uid);
const refused = e => { console.error(e); note(e.code === 'resource-exhausted' ? "Today's free limit has been reached. Your changes are saved here and will sync tomorrow." : "One change couldn't be saved. Please try it again.") };
function send(path, d) {
  if (path !== 'members/' + uid) return F.setDoc(itemRef(path.slice(priv().length + 1)), d).catch(refused);
  const me = {name: clean(d.name).slice(0, 40), emblem: d.emblem ?? 7, about: clean(d.about).slice(0, 200)};
  if (me.name !== profileDoc.name || me.emblem !== profileDoc.emblem || me.about !== (profileDoc.about || '')) { profileDoc = {...profileDoc, ...me}; F.setDoc(memberRef(), profileDoc).catch(refused) }
  if (window.BOOK_LOCKED()) return;
  const feed = {}; for (const k in d.feed || {}) feed[k] = {...d.feed[k], s: clean(d.feed[k].s)};
  F.setDoc(boardRef(), {...me, count: d.count || 0, feed, posts: (d.posts || []).map(p => ({...p, t: clean(p.t)})), cheers: d.cheers || [], at: Date.now()}).catch(refused);
}
let opened; const isOpen = new Promise(r => opened = r);
const db = {doc: p => ({set: async d => { docs[p] = d; if (live) send(p, d); else store('bb-docs-me-' + BOOK, JSON.stringify(docs)); fire() }}),
  collection: c => ({onSnapshot: f => { listeners.push([c, f]); if (loaded) setTimeout(() => f(snap(c)), 0) }})};
window.BB_DATA = {use: async n => { await isOpen; return n === 'db' ? db : {id: async () => uid} }};

// ---- live data
const mineDoc = b => ({count: 0, feed: {}, posts: [], cheers: [], ...b, name: profileDoc.name, emblem: profileDoc.emblem, about: profileDoc.about || ''});
// Resolves once the server has answered, or after a few seconds with whatever this device has.
const listen = (ref, put) => wait(new Promise(ok => stops.push(F.onSnapshot(ref, {includeMetadataChanges: true}, s => { put(s); fire(); if (!s.metadata.fromCache) ok(true) }, e => { console.error(e); ok(false) }))), 5000);
const start = () => Promise.all([
  listen(F.collection(fs, 'users', uid, 'books', BOOK, 'items'), s => { for (const k of under(priv())) if (k !== priv() + '/settings') delete docs[k]; s.forEach(d => docs[priv() + '/' + d.id] = d.data()) }),
  listen(itemRef('settings'), s => { if (s.exists()) docs[priv() + '/settings'] = s.data() }),
  listen(boardRef(), s => { docs['members/' + uid] = mineDoc(s.data()) })]);
// Everyone else's boards load only when the Club page is opened, which keeps free usage low.
let club = false;
const openClub = () => { if (!live || !uid || club || BOOK === 'none') return; club = true;
  listen(F.query(F.collection(fs, 'books', BOOK, 'boards'), F.orderBy('at', 'desc'), F.limit(200)), s => { for (const k of under('members')) if (k !== 'members/' + uid) delete docs[k]; s.forEach(d => { if (d.id !== uid) docs['members/' + d.id] = d.data() }) }) };
$('n-club').addEventListener('click', openClub);

// ---- workbooks: the newest one that has started is the one in use. Earlier ones live on as banner badges only.
const today = () => { const d = new Date; return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` };
let shelved = [];
async function shelf() {
  const s = await F.getDocs(F.collection(fs, 'workbooks')); shelved = s.docs.map(d => ({id: d.id, ...d.data()})).sort((a, b) => a.starts < b.starts ? 1 : -1);
  const want = shelved.find(x => x.starts <= today()); if (!want) return false;
  const key = want.id + ':' + want.version; let tried = null; try { tried = sessionStorage.getItem('bb-tried') } catch {}
  if ((want.id === BOOK && want.version === window.BOOK.version) || tried === key) return false;
  try { sessionStorage.setItem('bb-tried', key) } catch {}
  if (!store('bb-book-' + want.id, want.content) || !store('bb-book', want.id)) return false;
  location.reload(); return true;
}
// Badges from finished workbooks, for the banner. They can't change, so each is fetched once per device.
async function past() {
  const all = []; for (const w of shelved.filter(x => x.id !== BOOK && x.ends < window.BOOK.starts)) {
    const k = `bb-past-${uid}-${w.id}`; let c = read(k);
    if (!c.items) { try { const s = await F.getDocs(F.collection(fs, 'users', uid, 'books', w.id, 'items')); if (s.metadata.fromCache) continue; c = {title: w.title, starts: w.starts, rank: '', patches: [], items: []};
      s.forEach(d => { const x = d.data(); if (d.id === 'summary') Object.assign(c, {rank: x.rank, patches: x.patches || []}); else if (x.done) c.items.push({...x, id: d.id, nm: x.nm || d.id}) }); store(k, JSON.stringify(c)) } catch (e) { console.error(e); continue } }
    if (c.items.length) all.push(c);
  }
  window.PAST = all; window.REDRAW();
}

// ---- screens
let mode = 'create', anyone = false;
const joinRef = () => F.doc(fs, 'config', 'join'), codeBox = () => { const on = /create|finish/.test(mode) && !anyone; $('w-code').hidden = !on; $('a-code').disabled = !on || !live; if (mode === 'finish') $('a-p').textContent = anyone ? 'Add your name to finish joining.' : T.finish[1] };
const T = {
  create: ['Create your account', 'Choose the name other members will see. Your email address stays private.', 'Create account', 'name email pass code ems'],
  signin: ['Welcome back', 'Sign in to open your badge book.', 'Sign in', 'email pass'],
  finish: ['Almost there', 'Add your name and invite code to finish joining.', 'Join', 'name code ems'],
  forgot: ['Reset your password', "Enter your email and we'll send you a link to choose a new one.", 'Send link', 'email']};
const err = t => { $('a-err').textContent = t || ''; $('a-err').hidden = !t }, good = t => { $('a-ok').textContent = t || ''; $('a-ok').hidden = !t };
function screen(m) {
  mode = m; const s = T[m][3].split(' ');
  $('auth').hidden = false; document.body.classList.add('locked'); $('a-h').textContent = T[m][0]; $('a-p').textContent = T[m][1]; $('a-go').textContent = T[m][2];
  for (const k of ['name', 'email', 'pass', 'code', 'ems']) { const on = s.includes(k); $('w-' + k).hidden = !on; $('w-' + k).querySelectorAll('input').forEach(e => e.disabled = !on || (!live && /email|pass|code/.test(k))) }
  $('a-pass').autocomplete = m === 'signin' ? 'current-password' : 'new-password'; $('a-hint').hidden = m === 'signin';
  $('a-swap').textContent = m === 'create' ? 'I already have an account' : m === 'signin' ? 'Create an account' : m === 'finish' ? 'Use a different account' : 'Back to sign in';
  $('a-forgot').hidden = m !== 'signin'; $('a-rules').hidden = m !== 'create'; $('a-pass').value = ''; err(''); good('');
  if (!live) { $('a-pre').hidden = false; $('a-go').textContent = 'Try the preview'; $('a-swap').hidden = true }
  codeBox(); if (live && /create|finish/.test(m)) F.getDocFromServer(joinRef()).then(s => { anyone = s.data()?.open === true; codeBox() }).catch(() => {});
}
const plain = e => ({'auth/email-already-in-use': 'That email already has an account. Try signing in.', 'auth/invalid-credential': "That email and password don't match.", 'auth/wrong-password': "That email and password don't match.", 'auth/user-not-found': "That email and password don't match.", 'auth/weak-password': 'Please choose a longer password.', 'auth/password-does-not-meet-requirements': 'Please choose a stronger password.', 'auth/invalid-email': 'Please check that email address.', 'auth/too-many-requests': 'Too many tries. Please wait a few minutes.', 'auth/network-request-failed': 'No connection. Check your internet and try again.', 'auth/user-disabled': 'This account has been turned off.', 'auth/operation-not-allowed': "Email sign-in isn't turned on yet. The owner needs to finish setup.", 'auth/admin-restricted-operation': "New accounts aren't open right now.", unavailable: 'No connection. Check your internet and try again.'}[e.code] || e.say || "That didn't work. Please try again.");
$('a-ems').innerHTML = window.EMBLEMS('a-em');
const joinClub = async (user, name, emblem, code) => {
  uid = user.uid; profileDoc = {name: clean(name).slice(0, 40), emblem, about: '', code: code.trim()};
  try { await F.setDoc(memberRef(), profileDoc) } catch (e) { uid = null; throw e.code === 'permission-denied' ? {say: "That invite code isn't right. Check it with the person who invited you.", code: 'invite'} : e }
};
let working = false;
$('a-form').addEventListener('submit', async e => {
  e.preventDefault(); err(''); good(''); const pass = $('a-pass').value, email = $('a-email').value.trim(), name = $('a-name').value.trim().replace(/\s+/g, ' '), emblem = +document.querySelector('[name=a-em]:checked').value;
  if (/create|finish/.test(mode) && !name) return err('Please enter a name.');
  if (!live) { uid = 'me'; docs = read('bb-docs-me-' + BOOK); docs['members/me'] = {count: 0, feed: {}, posts: [], cheers: [], ...docs['members/me'], name, emblem}; store('bb-docs-me-' + BOOK, JSON.stringify(docs)); return enter({uid: 'me'}) }
  if (working) return; working = true; $('a-go').disabled = true;
  try {
    if (mode === 'forgot') { await F.sendPasswordResetEmail(auth, email); good(`If ${email} has an account, a link is on its way. Check your spam folder too.`) }
    else if (mode === 'finish') { await joinClub(auth.currentUser, name, emblem, $('a-code').value); await enter(auth.currentUser) }
    else if (mode === 'signin') await enter((await F.signInWithEmailAndPassword(auth, email, pass)).user);
    else { const {user} = await F.createUserWithEmailAndPassword(auth, email, pass);
      try { await joinClub(user, name, emblem, $('a-code').value) } catch (x) { if (x.code === 'invite') await F.deleteUser(user); throw x }
      await enter(user) }
  } catch (x) { console.error(x); err(plain(x)) } finally { working = false; $('a-go').disabled = false }
});
$('a-swap').onclick = async () => { if (mode === 'finish') { await F.signOut(auth); uid = null; return screen('signin') } screen(mode === 'signin' ? 'create' : 'signin') };
$('a-forgot').onclick = () => screen('forgot');

async function enter(user) {
  uid = user.uid;
  if (live) {
    let m = null; try { m = await wait(F.getDocFromServer(memberRef()), navigator.onLine ? 6000 : 1) } catch (e) { if (e.code === 'permission-denied') m = {exists: () => false}; else console.error(e) }
    if (m && !m.exists()) { uid = null; return screen('finish') }
    if (m) { profileDoc = m.data(); store('bb-me-' + uid, JSON.stringify(profileDoc)) }
    else { profileDoc = read('bb-me-' + uid); if (!profileDoc.name) { uid = null; screen('signin'); return err("Your badge book can't be reached. Check your connection, then try again.") } }
    try { if (m && await wait(shelf(), 6000)) return } catch (e) { console.error(e) }
    await start();
    if (!docs['members/' + uid]) docs['members/' + uid] = mineDoc({});
    F.getDocFromServer(F.doc(fs, 'config', 'access')).then(s => { isOwner = true; ownerTools(s.data()?.code || ''); return F.getDocFromServer(joinRef()) }).then(s => { anyone = s.data()?.open === true; showOpen() }).catch(() => {});
  }
  loaded = true; $('auth').hidden = true; document.body.classList.remove('locked'); opened(); fire(); signal();
  if (live) { past(); if (!docs['members/' + uid].at) setTimeout(() => send('members/' + uid, docs['members/' + uid]), 300) }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && live && loaded && navigator.onLine && !document.querySelector('dialog[open]')) shelf().catch(() => {}) });

// ---- account section of the profile page
$('acct').innerHTML = `<div class="pc" id="own" hidden></div><form id="ef"><h2>Email</h2><p class="soft">Only used to sign in. Members never see it.</p><p><strong id="e-now"></strong></p><label class="f">New email<input id="e-new" type="email" autocomplete="email" autocapitalize="none" required></label><label class="f">Current password<input id="e-pass" type="password" autocomplete="current-password" required></label><button class="go">Change email</button><p id="e-t" class="say2" role="status"></p></form>
<form id="pf"><h2>Password</h2><label class="f">Current password<input id="p-old" type="password" autocomplete="current-password" required></label><label class="f">New password<input id="p-new" type="password" autocomplete="new-password" minlength="8" required><span class="soft sm" style="font-weight:400">At least 8 characters</span></label><button class="go">Change password</button><p id="p-t" class="say2" role="status"></p></form>
<div class="pc"><h2>Account</h2><div class="tags"><button type="button" id="x-hid">Show hidden members</button><button type="button" id="x-out">Sign out</button><button type="button" id="x-del">Delete account</button></div><form id="x-sure" hidden style="padding:0;margin:0"><p><strong>Delete your account?</strong> This permanently erases your badges, notes and posts. It can't be undone.</p><label class="f" id="x-pw">Your password<input id="x-pass" type="password" autocomplete="current-password"></label><button class="go">Delete everything</button></form><p id="x-msg" class="say2" role="status"></p><p class="soft sm"><a href="privacy.html">How your information is used</a></p></div>`;
if (!live) { $('ef').innerHTML = '<h2>Email and password</h2><p class="soft">In the finished app, members change their email and password here.</p>'; $('pf').hidden = $('x-out').hidden = $('x-pw').hidden = true; $('x-del').textContent = 'Erase this preview' }
document.addEventListener('click', e => { if (!e.target.closest('#n-profile,#meb,[data-goal]')) return; $('x-sure').hidden = true; $('x-msg').textContent = ''; $('x-hid').hidden = !hidden().length; if (live) $('e-now').textContent = auth.currentUser?.email || '' });
const busy = async (form, out, work) => { const b = form.querySelector('.go'); b.disabled = true; out.textContent = ''; try { await work() } catch (x) { console.error(x); out.textContent = plain(x) } finally { b.disabled = false } };
const check = async pass => { try { await F.reauthenticateWithCredential(auth.currentUser, F.EmailAuthProvider.credential(auth.currentUser.email, pass)) } catch (e) { throw /credential|password/.test(e.code) ? {say: "That isn't your current password."} : e } };
if (live) {
  $('ef').addEventListener('submit', e => { e.preventDefault(); busy($('ef'), $('e-t'), async () => { const m = $('e-new').value.trim(); await check($('e-pass').value); await F.verifyBeforeUpdateEmail(auth.currentUser, m); $('ef').reset(); $('e-t').textContent = `We sent a link to ${m}. Open it to confirm, then sign in with the new address.` }) });
  $('pf').addEventListener('submit', e => { e.preventDefault(); busy($('pf'), $('p-t'), async () => { await check($('p-old').value); await F.updatePassword(auth.currentUser, $('p-new').value); $('pf').reset(); $('p-t').textContent = 'Password changed.' }) });
}
const leave = async () => { stops.forEach(f => f()); if (live) { await F.terminate(fs).catch(() => {}); await F.clearIndexedDbPersistence(fs).catch(() => {}); await F.signOut(auth).catch(() => {}) }
  try { sessionStorage.removeItem('bb-tried'); for (const k of Object.keys(localStorage)) if (k.startsWith('bb-')) localStorage.removeItem(k) } catch {} location.reload() };
$('x-out').onclick = async () => { $('x-msg').textContent = 'Signing out…'; if (!await wait(F.waitForPendingWrites(fs).then(() => true), 5000)) return $('x-msg').textContent = "Some changes haven't synced yet. Connect to the internet, then sign out."; leave() };
$('x-del').onclick = () => { $('x-sure').hidden = false; $('x-sure').scrollIntoView({block: 'nearest'}) };
$('x-sure').addEventListener('submit', e => { e.preventDefault(); busy($('x-sure'), $('x-msg'), async () => {
  if (live) {
    await check($('x-pass').value); const gone = [], books = await F.getDocs(F.collection(fs, 'workbooks'));
    for (const b of ['all', ...books.docs.map(d => d.id)]) { (await F.getDocs(F.collection(fs, 'users', uid, 'books', b, 'items'))).forEach(d => gone.push(d.ref)); if (b !== 'all') gone.push(F.doc(fs, 'books', b, 'boards', uid)) }
    stops.forEach(f => f()); stops = []; gone.push(memberRef());
    for (let i = 0; i < gone.length; i += 400) { const w = F.writeBatch(fs); gone.slice(i, i + 400).forEach(r => w.delete(r)); await w.commit() }
    await F.deleteUser(auth.currentUser);
  }
  await leave();
}) });
$('x-hid').onclick = () => { db.doc(priv() + '/settings').set({hidden: []}); $('x-hid').hidden = true; $('x-msg').textContent = 'Everyone is showing again.' };

// ---- owner tools: only the owner's email can use these, and Firebase enforces that
const showOpen = () => { $('o-open').checked = anyone; $('o-open').disabled = false; $('o-s').textContent = anyone ? 'On. Anyone who finds the link can join and see the badges.' : 'Off. New members need the invite code.' };
function ownerTools(code) {
  const o = $('own'); o.hidden = false;
  o.innerHTML = '<h2>Owner tools</h2><p class="soft">Only you can see this.</p><style>#own .sw{display:flex;gap:14px;align-items:center;justify-content:space-between;font-weight:600;cursor:pointer}#own .sw small{display:block;font-weight:400;font-size:14px}input[role=switch]{appearance:none;width:52px;height:30px;min-height:0;border-radius:15px;background:var(--mauve);position:relative;flex:none;margin:0;cursor:pointer;border:0;padding:0}input[role=switch]::after{content:"";position:absolute;left:3px;top:3px;width:24px;height:24px;border-radius:50%;background:#fff;transition:left .15s}input[role=switch]:checked{background:var(--red)}input[role=switch]:checked::after{left:25px}@media(prefers-reduced-motion:reduce){input[role=switch]::after{transition:none}}</style><label class="sw"><span>Anyone can join without a code<small id="o-s"></small></span><input type="checkbox" role="switch" id="o-open" aria-describedby="o-s" disabled></label><form id="o-c" style="padding:0;margin:0"><label class="f">Invite code<input type="text" id="o-code" maxlength="40" autocomplete="off" autocapitalize="none" required></label><button class="go">Save code</button></form><div><p style="font-weight:600">Workbooks</p><div id="o-w"></div></div><label class="f">Add or update a workbook (.json file)<input type="file" id="o-f" accept=".json,application/json"></label><p id="o-t" class="say2" role="status"></p><div class="tags"><button type="button" id="o-p">See members and reports</button></div><div id="o-l"></div>';
  $('o-code').value = code; const say = t => $('o-t').textContent = t, row = (t, b) => { const p = document.createElement('p'); p.style.cssText = 'display:flex;gap:12px;align-items:center;justify-content:space-between;margin:8px 0;overflow-wrap:anywhere'; const s = document.createElement('span'); s.textContent = t; p.append(s); if (b) p.append(b); return p };
  const books = () => $('o-w').replaceChildren(...(shelved.length ? shelved.map(w => row(`${w.title}, ${w.starts} to ${w.ends}${w.id === BOOK ? ' (open now)' : w.starts > today() ? ' (coming up)' : ''}`)) : [row('None yet. Add the first one below.')])); books();
  $('o-open').onchange = async e => { const v = e.target.checked; e.target.disabled = true; say(''); try { await F.setDoc(joinRef(), {open: v}); anyone = v } catch (x) { console.error(x); say(plain(x)) } showOpen(); $('o-open').focus() };
  $('o-c').addEventListener('submit', async e => { e.preventDefault(); try { await F.setDoc(F.doc(fs, 'config', 'access'), {code: $('o-code').value.trim()}); say(anyone ? "Invite code saved. It isn't needed while anyone can join." : 'Invite code saved. New members need it to join.') } catch (x) { console.error(x); say(plain(x)) } });
  $('o-f').addEventListener('change', async e => { const f = e.target.files[0]; if (!f) return; let b; try { b = JSON.parse(await f.text()) } catch { return say("That file couldn't be read as a workbook.") }
    const bad = window.checkWorkbook(b); if (bad.length) return say('Please fix this first: ' + bad.slice(0, 3).join('; '));
    b.version = Math.max(b.version, (shelved.find(x => x.id === b.id)?.version || 0) + 1); const at = d => F.Timestamp.fromDate(new Date(d + 'T00:00:00Z'));
    try { await F.setDoc(F.doc(fs, 'workbooks', b.id), {title: b.title, starts: b.starts, ends: b.ends, opens: at(b.starts), closes: at(b.ends), version: b.version, content: JSON.stringify(b)}); say(`${b.title} added, with ${b.badges.length} badges.`); if (!await shelf()) books() } catch (x) { console.error(x); say(plain(x)) } e.target.value = '' });
  $('o-p').onclick = async () => { try { const [m, r] = await Promise.all([F.getDocs(F.collection(fs, 'members')), F.getDocs(F.collection(fs, 'reports'))]), nm = {}; m.forEach(d => nm[d.id] = d.data().name);
    const btn = (t, f) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.style.flex = 'none'; b.onclick = f; return b }, out = [];
    r.forEach(d => { const x = d.data(), p = row(`Report about ${nm[x.member] || 'a former member'}: ${x.body}`, btn('Done', async () => { await F.deleteDoc(d.ref); p.remove() })); out.push(p) }); if (!out.length) out.push(row('No reports.'));
    m.forEach(d => { if (d.id === uid) return; const b = btn('Remove', async () => { if (b.textContent === 'Remove') { b.textContent = 'Tap again to remove'; return } try { await F.deleteDoc(F.doc(fs, 'books', BOOK, 'boards', d.id)); await F.deleteDoc(d.ref); p.remove(); say(anyone ? 'Removed. They can rejoin while anyone can join.' : 'Removed. Change the invite code so they can\'t rejoin.') } catch (x) { console.error(x); say(plain(x)) } }), p = row(d.data().name, b); out.push(p) }); $('o-l').replaceChildren(...out) } catch (x) { console.error(x); say(plain(x)) } };
}

// ---- report and hide
let about = null;
document.addEventListener('click', e => { const t = e.target.closest('[data-more]'); if (!t) return; about = {id: t.dataset.more, item: t.dataset.item, body: t.closest('li')?.querySelector('div')?.innerText || ''}; $('mod-t').textContent = ''; $('mod').showModal() });
$('m-rep').onclick = async () => { try { if (live) await F.addDoc(F.collection(fs, 'reports'), {reporter: uid, member: about.id, item: about.item.slice(0, 200), body: about.body.slice(0, 400), at: Date.now()}); $('mod-t').textContent = 'Thank you. This was reported.' } catch (e) { $('mod-t').textContent = plain(e) } };
$('m-hide').onclick = () => { db.doc(priv() + '/settings').set({hidden: [...new Set([...hidden(), about.id])]}); $('mod').close() };
$('m-x').onclick = () => $('mod').close();

// ---- home screen: a phone keeps the installed copy separate, so people are asked to install before they sign up
const onHome = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true || !!window.Capacitor?.isNativePlatform?.(), ua = navigator.userAgent;
const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), droid = /Android/.test(ua);
const share = '<svg class="i" viewBox="0 0 24 24" style="fill:none;stroke:currentColor;stroke-width:2" aria-hidden="true"><path d="M8 9H5v12h14V9h-3M12 15V2M8 6l4-4 4 4"/></svg>';
if (live && !onHome && (ios || droid)) {
  $('a2h').hidden = false;
  $('a2h-t').innerHTML = ios ? `<ol><li>Open this page in Safari and tap Share ${share}. If you don't see it, tap the three dots first.</li><li>Scroll down and tap <strong>Add to Home Screen</strong>, then <strong>Add</strong>.</li><li>Open it from the new icon and create your account there.</li></ol>`
    : '<button type="button" id="a2h-b" class="go" hidden>Install</button><ol><li>Tap the three dots at the top of Chrome.</li><li>Tap <strong>Add to Home screen</strong>, then <strong>Install</strong>.</li><li>Open it from the new icon.</li></ol>';
}
addEventListener('beforeinstallprompt', e => { const b = $('a2h-b'); if (!b) return; e.preventDefault(); b.hidden = false; $('a2h').open = true; b.onclick = () => { e.prompt(); b.hidden = true } });
if (live && 'serviceWorker' in navigator && !window.Capacitor) navigator.serviceWorker.register('sw.js').catch(() => {});

// ---- start
$('a-art').innerHTML = `<svg viewBox="0 24 800 196">${window.HOUSES(23)}</svg>`;
window.START_APP();
if (!live) { if (read('bb-docs-me-' + BOOK)['members/me']) { docs = read('bb-docs-me-' + BOOK); enter({uid: 'me'}) } else screen('create') }
else auth.authStateReady().then(() => auth.currentUser ? enter(auth.currentUser) : screen('create')).catch(e => { screen('signin'); err(plain(e)) });
}
