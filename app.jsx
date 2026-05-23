// faceTrain — Main App with router

function App() {
  const [screen, setScreen] = React.useState('home');
  const [params, setParams] = React.useState({});
  const [history, setHistory] = React.useState([]);

  const go = (next, p = {}) => {
    setHistory(h => [...h, { screen, params }]);
    setScreen(next);
    setParams(p);
  };

  const back = () => {
    if (history.length === 0) return setScreen('home');
    const prev = history[history.length - 1];
    setHistory(h => h.slice(0, -1));
    setScreen(prev.screen);
    setParams(prev.params);
  };

  // screens that have their own bottom-nav-hiding flow:
  const noBottomNav = ['session', 'sessionComplete', 'admin'];
  const bottomNavCurrent = (() => {
    if (['home'].includes(screen)) return 'home';
    if (['exerciseList', 'exerciseDetail'].includes(screen)) return 'exerciseList';
    if (['progress'].includes(screen)) return 'progress';
    if (['gameMap'].includes(screen)) return 'gameMap';
    if (['profile', 'settings'].includes(screen)) return 'profile';
    return null;
  })();

  // Show a screen-jump pill for easy navigation around the prototype
  const [showJump, setShowJump] = React.useState(false);

  return (
    <div className="app-bg" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Top status spacer (the iOS frame status bar overlay) */}
      <div style={{ height: 58, flexShrink: 0 }} />

      {/* Main content area */}
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }} data-screen-label={screen}>
        {screen === 'home'              && <HomeScreen           go={go} />}
        {screen === 'exerciseList'      && <ExerciseListScreen   go={go} params={params} />}
        {screen === 'exerciseDetail'    && <ExerciseDetailScreen go={go} params={params} />}
        {screen === 'session'           && <SessionScreen        go={go} params={params} />}
        {screen === 'sessionComplete'   && <SessionCompleteScreen go={go} params={params} />}
        {screen === 'progress'          && <ProgressScreen       go={go} />}
        {screen === 'gameMap'           && <GameMapScreen        go={go} />}
        {screen === 'profile'           && <ProfileScreen        go={go} />}
        {screen === 'settings'          && <SettingsScreen       go={go} />}
        {screen === 'admin'             && <AdminScreen          go={go} />}
      </div>

      {/* Bottom nav */}
      {bottomNavCurrent && !noBottomNav.includes(screen) && (
        <div style={{ flexShrink: 0, paddingBottom: 28 }}>
          <BottomNav current={bottomNavCurrent} go={(t) => {
            const map = { home: 'home', exerciseList: 'exerciseList', progress: 'progress', gameMap: 'gameMap', profile: 'profile' };
            go(map[t] || 'home');
          }} />
        </div>
      )}
      {!bottomNavCurrent && <div style={{ flexShrink: 0, height: 34 }} />}
    </div>
  );
}

// Screen jumper sidebar — sits beside the phone so reviewers can hop around quickly
function ScreenJumper({ current, onJump }) {
  const screens = [
    { id: 'home',            label: 'หน้าแรก',        emoji: '🏠' },
    { id: 'exerciseList',    label: 'รายการท่า',      emoji: '📋' },
    { id: 'exerciseDetail',  label: 'รายละเอียดท่า',  emoji: '🔍' },
    { id: 'session',         label: 'ออกกำลังกาย',    emoji: '💪' },
    { id: 'sessionComplete', label: 'จบเซสชั่น',      emoji: '🏆' },
    { id: 'progress',        label: 'ความก้าวหน้า',    emoji: '📊' },
    { id: 'gameMap',         label: 'แผนที่ด่าน',     emoji: '🎮' },
    { id: 'profile',         label: 'โปรไฟล์',        emoji: '👤' },
    { id: 'settings',        label: 'ตั้งค่า',         emoji: '⚙️' },
    { id: 'admin',           label: 'Admin',          emoji: '🛡' },
  ];
  return (
    <div style={{
      width: 240, background: '#fff', borderRadius: 24,
      boxShadow: '0 8px 30px rgba(15,23,42,0.08)',
      padding: 16, height: 'fit-content',
    }}>
      <div style={{
        fontSize: 11, color: 'var(--ink-500)', fontWeight: 700,
        letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 12,
      }}>นำทางหน้าจอ</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {screens.map(s => (
          <button key={s.id} onClick={() => onJump(s.id)} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '10px 12px', borderRadius: 12,
            border: 'none', background: current === s.id ? 'var(--blue-50)' : 'transparent',
            color: current === s.id ? 'var(--blue-700)' : 'var(--ink-700)',
            fontWeight: current === s.id ? 700 : 500,
            fontSize: 14, fontFamily: 'inherit',
            textAlign: 'left', cursor: 'pointer',
          }}>
            <span style={{ fontSize: 18 }}>{s.emoji}</span>
            <span style={{ flex: 1 }}>{s.label}</span>
            {current === s.id && <div className="dot" style={{ background: 'var(--blue-600)' }} />}
          </button>
        ))}
      </div>
      <div style={{
        marginTop: 14, padding: '10px 12px',
        background: 'var(--blue-50)', borderRadius: 12,
        fontSize: 12, color: 'var(--ink-700)', lineHeight: 1.5,
      }}>
        💡 ลองกดปุ่ม "เริ่มฝึก" ใน <b>รายละเอียดท่า</b> เพื่อดูเซสชั่นจริง
      </div>
    </div>
  );
}

// Outer page — phone in the middle, jumper on the side
function Page() {
  const [current, setCurrent] = React.useState('home');
  const [params, setParams] = React.useState({});
  const [bumpKey, setBumpKey] = React.useState(0);

  // Pass a controlled router into App
  return (
    <div style={{
      display: 'flex', justifyContent: 'center', alignItems: 'flex-start',
      gap: 40, padding: '40px 24px', minHeight: '100vh',
    }}>
      <div style={{ position: 'sticky', top: 40 }}>
        <ScreenJumper current={current} onJump={(s) => {
          setCurrent(s);
          setParams({});
          setBumpKey(k => k + 1);
        }} />
      </div>

      <IOSDevice width={402} height={874}>
        <ControlledApp key={bumpKey} initialScreen={current} initialParams={params} onScreenChange={setCurrent} />
      </IOSDevice>

      {/* right side: brief design notes */}
      <div style={{ width: 240, height: 'fit-content' }}>
        <div style={{
          background: '#fff', borderRadius: 24,
          boxShadow: '0 8px 30px rgba(15,23,42,0.08)',
          padding: 18,
        }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--blue-700)', letterSpacing: -0.5 }}>faceTrain</div>
          <div style={{ fontSize: 13, color: 'var(--ink-500)', marginTop: 2 }}>แอปฝึกกล้ามเนื้อปาก สำหรับผู้สูงอายุ</div>

          <div style={{ marginTop: 16, fontSize: 12, color: 'var(--ink-700)', lineHeight: 1.6 }}>
            <div style={{ fontWeight: 700, color: 'var(--ink-900)', marginBottom: 6 }}>หลักการออกแบบ</div>
            <ul style={{ paddingLeft: 16, margin: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <li>ตัวอักษร ≥ 14px อ่านง่าย</li>
              <li>ปุ่มสูง ≥ 52px แตะง่าย</li>
              <li>สีฟ้าหลัก #2563EB คอนทราสต์สูง</li>
              <li>มาสคอตแสดงทุกท่าออกกำลังกาย</li>
              <li>เสียงพากย์ + นับถอยหลังประกอบ</li>
            </ul>
          </div>

          <div style={{ marginTop: 14, fontSize: 12, color: 'var(--ink-700)', lineHeight: 1.6 }}>
            <div style={{ fontWeight: 700, color: 'var(--ink-900)', marginBottom: 6 }}>10 ท่าฝึก</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {EXERCISES.map(e => (
                <div key={e.id} className="row" style={{ gap: 6 }}>
                  <span style={{ width: 18, color: 'var(--blue-600)', fontWeight: 700 }}>{e.no}.</span>
                  <span>{e.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Controlled wrapper - lets outer jumper pre-set screen
function ControlledApp({ initialScreen, initialParams, onScreenChange }) {
  const [screen, setScreen] = React.useState(initialScreen || 'home');
  const [params, setParams] = React.useState(initialParams || {});
  const [history, setHistory] = React.useState([]);

  React.useEffect(() => {
    onScreenChange && onScreenChange(screen);
  }, [screen]);

  const go = (next, p = {}) => {
    setHistory(h => [...h, { screen, params }]);
    setScreen(next);
    setParams(p);
  };

  const noBottomNav = ['session', 'sessionComplete', 'admin'];
  const bottomNavCurrent = (() => {
    if (['home'].includes(screen)) return 'home';
    if (['exerciseList', 'exerciseDetail'].includes(screen)) return 'exerciseList';
    if (['progress'].includes(screen)) return 'progress';
    if (['gameMap'].includes(screen)) return 'gameMap';
    if (['profile', 'settings'].includes(screen)) return 'profile';
    return null;
  })();

  return (
    <div className="app-bg" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: 58, flexShrink: 0 }} />
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }} className="no-scrollbar" data-screen-label={screen}>
        {screen === 'home'              && <HomeScreen           go={go} />}
        {screen === 'exerciseList'      && <ExerciseListScreen   go={go} params={params} />}
        {screen === 'exerciseDetail'    && <ExerciseDetailScreen go={go} params={params} />}
        {screen === 'session'           && <SessionScreen        go={go} params={params} />}
        {screen === 'sessionComplete'   && <SessionCompleteScreen go={go} params={params} />}
        {screen === 'progress'          && <ProgressScreen       go={go} />}
        {screen === 'gameMap'           && <GameMapScreen        go={go} />}
        {screen === 'profile'           && <ProfileScreen        go={go} />}
        {screen === 'settings'          && <SettingsScreen       go={go} />}
        {screen === 'admin'             && <AdminScreen          go={go} />}
      </div>
      {bottomNavCurrent && !noBottomNav.includes(screen) && (
        <div style={{ flexShrink: 0, paddingBottom: 28 }}>
          <BottomNav current={bottomNavCurrent} go={(t) => {
            go(t);
          }} />
        </div>
      )}
      {(!bottomNavCurrent || noBottomNav.includes(screen)) && <div style={{ flexShrink: 0, height: 34 }} />}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Page />);
