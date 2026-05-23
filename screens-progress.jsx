// faceTrain — Progress, GameMap, Profile, Settings, Admin screens

// ─── Progress Screen ───────────────────────────────────────────
function ProgressScreen({ go }) {
  const days = ['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา'];
  const todayIdx = 4; // ศุกร์
  return (
    <div className="screen" style={{ padding: '0 0 24px' }}>
      <div className="app-header">
        <div style={{ width: 44 }} />
        <div className="h-page">ความก้าวหน้า</div>
        <button className="gear" onClick={() => go('settings')}>{ic.gear}</button>
      </div>

      <div style={{ padding: '0 16px' }}>
        {/* Hero stat */}
        <div className="card" style={{
          padding: 18,
          background: 'linear-gradient(135deg, #2563EB 0%, #1E40AF 100%)',
          color: '#fff',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', right: -10, top: -10 }}>
            <div style={{
              width: 64, height: 64, borderRadius: 14,
              background: 'rgba(255,255,255,0.15)',
              display: 'grid', placeItems: 'center', color: '#FBBF24',
            }}>{ic.trophy}</div>
          </div>
          <div style={{ fontSize: 13, opacity: 0.85, fontWeight: 600 }}>ฝึกทั้งหมด</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 2 }}>
            <span style={{ fontSize: 36, fontWeight: 800 }}>{TOTAL_SESSIONS}</span>
            <span style={{ fontSize: 16, fontWeight: 600, opacity: 0.85 }}>ครั้ง</span>
          </div>
          <div className="row" style={{ gap: 18, marginTop: 14 }}>
            <div>
              <div style={{ fontSize: 12, opacity: 0.85 }}>คะแนนรวม</div>
              <div style={{ fontSize: 18, fontWeight: 700, marginTop: 2 }}>{POINTS} <span style={{ fontSize: 12, opacity: 0.7 }}>คะแนน</span></div>
            </div>
            <div>
              <div style={{ fontSize: 12, opacity: 0.85 }}>ระดับ</div>
              <div style={{ fontSize: 18, fontWeight: 700, marginTop: 2 }}>เลเวล {LEVEL}</div>
            </div>
            <div>
              <div style={{ fontSize: 12, opacity: 0.85 }}>เหรียญ</div>
              <div style={{ fontSize: 18, fontWeight: 700, marginTop: 2 }}>{MEDALS} <span style={{ fontSize: 12, opacity: 0.7 }}>🏅</span></div>
            </div>
          </div>
        </div>

        {/* Weekly chart */}
        <div className="card" style={{ marginTop: 12 }}>
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 14 }}>
            <div>
              <div style={{ fontWeight: 700 }}>พัฒนาการรายสัปดาห์</div>
              <div style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 2 }}>เป้าหมาย {TODAY_GOAL.total} ท่า/วัน</div>
            </div>
            <select style={{
              background: 'var(--ink-100)', border: 'none', borderRadius: 10,
              padding: '6px 12px', fontSize: 13, fontWeight: 600, color: 'var(--ink-700)',
              fontFamily: 'inherit',
            }}>
              <option>สัปดาห์นี้</option>
              <option>เดือนนี้</option>
              <option>3 เดือนที่แล้ว</option>
            </select>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, alignItems: 'end', height: 120 }}>
            {WEEKLY.map((v, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <div style={{ flex: 1, width: '100%', display: 'flex', alignItems: 'flex-end' }}>
                  <div style={{
                    width: '100%',
                    height: `${v}%`,
                    background: i === todayIdx
                      ? 'linear-gradient(180deg, #2563EB, #1E40AF)'
                      : 'linear-gradient(180deg, #BFDBFE, #93C5FD)',
                    borderRadius: 8,
                    position: 'relative',
                  }}>
                    {i === todayIdx && (
                      <div style={{
                        position: 'absolute', top: -22, left: '50%', transform: 'translateX(-50%)',
                        fontSize: 11, fontWeight: 700, color: 'var(--blue-700)',
                      }}>{v}%</div>
                    )}
                  </div>
                </div>
                <div style={{ fontSize: 12, color: i === todayIdx ? 'var(--blue-700)' : 'var(--ink-500)', fontWeight: i === todayIdx ? 700 : 500 }}>{days[i]}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Streak + time grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 12 }}>
          <div className="card" style={{ padding: 14 }}>
            <div className="row" style={{ gap: 8, marginBottom: 4 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: '#FFF7ED', display: 'grid', placeItems: 'center' }}>{ic.flame}</div>
              <div style={{ fontSize: 13, color: 'var(--ink-500)', fontWeight: 600 }}>ฝึกต่อเนื่อง</div>
            </div>
            <div style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>{STREAK_DAYS}<span style={{ fontSize: 14, color: 'var(--ink-500)', fontWeight: 600 }}> วัน</span></div>
          </div>
          <div className="card" style={{ padding: 14 }}>
            <div className="row" style={{ gap: 8, marginBottom: 4 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--blue-50)', display: 'grid', placeItems: 'center', color: 'var(--blue-600)' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/><path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
              </div>
              <div style={{ fontSize: 13, color: 'var(--ink-500)', fontWeight: 600 }}>เวลาทั้งหมด</div>
            </div>
            <div style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>
              {Math.floor(TOTAL_MINUTES / 60)}<span style={{ fontSize: 14, color: 'var(--ink-500)', fontWeight: 600 }}> ชม </span>
              {TOTAL_MINUTES % 60}<span style={{ fontSize: 14, color: 'var(--ink-500)', fontWeight: 600 }}> น</span>
            </div>
          </div>
        </div>

        {/* Exercise breakdown */}
        <div className="card" style={{ marginTop: 12 }}>
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ fontWeight: 700 }}>สถิติรายท่า</div>
            <button style={{ background: 'none', border: 'none', color: 'var(--blue-600)', fontSize: 13, fontWeight: 600 }}>ทั้งหมด</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {EXERCISES.slice(0, 5).map((ex, i) => {
              const pct = [85, 72, 60, 48, 30][i];
              return (
                <div key={ex.id}>
                  <div className="row" style={{ justifyContent: 'space-between', marginBottom: 4 }}>
                    <div className="row" style={{ gap: 8 }}>
                      <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--blue-50)', display: 'grid', placeItems: 'center' }}>
                        <Mascot pose={ex.pose} size={24} animated={false} />
                      </div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{ex.name}</div>
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--blue-700)' }}>{pct}%</div>
                  </div>
                  <div className="progress" style={{ height: 6 }}><span style={{ width: pct + '%' }} /></div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent achievements */}
        <div style={{ marginTop: 18 }}>
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
            <div className="h-section" style={{ fontSize: 18 }}>เหรียญที่ได้รับ</div>
            <button style={{ background: 'none', border: 'none', color: 'var(--blue-600)', fontSize: 13, fontWeight: 600 }}>ดูทั้งหมด</button>
          </div>
          <div className="no-scrollbar" style={{ overflowX: 'auto', margin: '0 -16px', padding: '4px 16px' }}>
            <div style={{ display: 'inline-flex', gap: 10 }}>
              {[
                { icon: '🔥', name: 'ฝึก 7 วันรวด', color: '#FFF7ED' },
                { icon: '⭐', name: 'นักฝึกหน้าใหม่', color: '#FEF3C7' },
                { icon: '💪', name: 'ครบ 100 ครั้ง', color: '#DCFCE7' },
                { icon: '🎯', name: 'ครบเป้าหมาย', color: '#DBEAFE' },
                { icon: '🏆', name: 'เลเวล 3', color: '#FEE2E2' },
              ].map((m, i) => (
                <div key={i} style={{
                  width: 100, padding: 12,
                  background: '#fff', borderRadius: 14, boxShadow: 'var(--shadow-card)',
                  textAlign: 'center', flexShrink: 0,
                }}>
                  <div style={{ width: 48, height: 48, borderRadius: '50%', background: m.color, display: 'grid', placeItems: 'center', margin: '0 auto', fontSize: 24 }}>{m.icon}</div>
                  <div style={{ fontSize: 12, fontWeight: 600, marginTop: 8, color: 'var(--ink-700)' }}>{m.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
Object.assign(window, { ProgressScreen });

// ─── Game Map ──────────────────────────────────────────────────
function GameMapScreen({ go }) {
  const levels = [
    { id: 1, x: 24, y: 14, stars: 3, locked: false, label: 'อ้าปาก' },
    { id: 2, x: 60, y: 28, stars: 3, locked: false, label: 'หุบปาก' },
    { id: 3, x: 26, y: 44, stars: 2, locked: false, label: 'ยิ้ม' },
    { id: 4, x: 64, y: 60, stars: 1, locked: false, label: 'จุ๊' },
    { id: 5, x: 30, y: 76, stars: 0, locked: false, label: 'เล่นใหม่' },
    { id: 6, x: 66, y: 92, stars: 0, locked: true, label: '???' },
  ];
  return (
    <div className="screen" style={{ padding: '0 0 24px' }}>
      <div className="app-header" style={{ padding: '8px 16px' }}>
        <button className="back" onClick={() => go('home')}>{ic.back}</button>
        <div className="h-page">แผนที่ด่าน</div>
        <div className="row" style={{ gap: 8, background: '#FEF3C7', padding: '6px 10px', borderRadius: 999, color: '#854D0E', fontWeight: 700, fontSize: 14 }}>
          {ic.star}<span>{POINTS}</span>
        </div>
      </div>

      <div style={{ padding: '0 16px' }}>
        {/* Map area */}
        <div className="game-bg" style={{
          position: 'relative', borderRadius: 22,
          minHeight: 480, padding: 16, overflow: 'hidden',
        }}>
          {/* decoration */}
          <div style={{ position: 'absolute', top: 16, right: 18, fontSize: 24 }}>☁️</div>
          <div style={{ position: 'absolute', top: 48, left: 18, fontSize: 22, opacity: 0.7 }}>☁️</div>
          <div style={{ position: 'absolute', bottom: 60, right: 26, fontSize: 26 }}>🌲</div>
          <div style={{ position: 'absolute', bottom: 24, left: 20, fontSize: 26 }}>🌲</div>
          <div style={{ position: 'absolute', top: 36, right: 80, fontSize: 18, opacity: 0.6 }}>🦋</div>

          {/* path */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} viewBox="0 0 100 110" preserveAspectRatio="none">
            <path d="M 30 18 Q 60 22 64 32 Q 50 42 30 48 Q 18 56 32 64 Q 60 64 68 78 Q 52 84 34 80 Q 22 88 36 100"
              stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 3" fill="none" opacity="0.9" />
          </svg>

          {/* level nodes */}
          {levels.map(lv => (
            <button key={lv.id} disabled={lv.locked} onClick={() => go('session', { exerciseId: EXERCISES[lv.id-1]?.id })} style={{
              position: 'absolute',
              left: `${lv.x}%`, top: `${lv.y}%`,
              transform: 'translate(-50%, -50%)',
              border: 'none',
              background: 'transparent',
              cursor: lv.locked ? 'not-allowed' : 'pointer',
            }}>
              <div style={{
                width: 68, height: 68, borderRadius: '50%',
                background: lv.locked ? '#94A3B8' : 'linear-gradient(135deg, #3B82F6, #2563EB)',
                color: '#fff', display: 'grid', placeItems: 'center',
                fontWeight: 800, fontSize: 28,
                boxShadow: lv.locked ? 'none' : '0 6px 20px rgba(37,99,235,0.45)',
                border: '4px solid #fff',
                position: 'relative',
              }}>
                {lv.locked ? '🔒' : lv.id}
                {!lv.locked && lv.stars > 0 && (
                  <div style={{
                    position: 'absolute', bottom: -12, left: '50%', transform: 'translateX(-50%)',
                    background: '#fff', borderRadius: 999, padding: '2px 6px',
                    display: 'flex', gap: 1, alignItems: 'center',
                    boxShadow: '0 2px 6px rgba(15,23,42,0.12)',
                  }}>
                    {[0,1,2].map(i => (
                      <span key={i} style={{ color: i < lv.stars ? '#F59E0B' : '#E2E8F0', fontSize: 12 }}>★</span>
                    ))}
                  </div>
                )}
              </div>
              {!lv.locked && (
                <div style={{
                  marginTop: 14, fontSize: 12, fontWeight: 700, color: 'var(--blue-700)',
                  background: 'rgba(255,255,255,0.85)', borderRadius: 999, padding: '2px 8px',
                  whiteSpace: 'nowrap',
                }}>{lv.label}</div>
              )}
            </button>
          ))}

          {/* treasure mid-map */}
          <div style={{ position: 'absolute', left: '20%', top: '62%', fontSize: 32 }}>📦</div>
          {/* flag end */}
          <div style={{ position: 'absolute', left: '76%', top: '94%', fontSize: 26 }}>🚩</div>
        </div>

        {/* Stats footer */}
        <div className="card" style={{ marginTop: 12 }}>
          <div className="row" style={{ justifyContent: 'space-around', textAlign: 'center' }}>
            <Stat label="ด่านที่ผ่าน" value="4" unit="/ 6 ด่าน" />
            <div style={{ width: 1, background: 'var(--ink-200)' }} />
            <Stat label="ดาวที่ได้" value="9" unit="/ 18 ดาว" />
            <div style={{ width: 1, background: 'var(--ink-200)' }} />
            <Stat label="หัวใจ" value="3" unit="❤️" />
          </div>
        </div>
      </div>
    </div>
  );
}
Object.assign(window, { GameMapScreen });

// ─── Profile ───────────────────────────────────────────────────
function ProfileScreen({ go }) {
  return (
    <div className="screen" style={{ padding: '0 0 24px' }}>
      <div className="app-header">
        <div style={{ width: 44 }} />
        <div className="h-page">โปรไฟล์</div>
        <button className="gear" onClick={() => go('settings')}>{ic.gear}</button>
      </div>

      <div style={{ padding: '0 16px' }}>
        {/* Profile card */}
        <div className="card" style={{ padding: 18, textAlign: 'center' }}>
          <div style={{
            width: 88, height: 88, borderRadius: '50%',
            background: 'var(--blue-100)', margin: '0 auto',
            display: 'grid', placeItems: 'center', position: 'relative',
          }}>
            <Mascot pose="smile" size={80} animated={false} />
            <div style={{
              position: 'absolute', bottom: -2, right: -2,
              width: 32, height: 32, borderRadius: '50%',
              background: '#fff', border: '1.5px solid var(--ink-200)',
              display: 'grid', placeItems: 'center',
              color: 'var(--blue-600)',
            }}>{ic.edit}</div>
          </div>
          <div style={{ fontSize: 20, fontWeight: 800, marginTop: 10 }}>คุณสมศรี ใจดี</div>
          <div style={{ fontSize: 13, color: 'var(--ink-500)', marginTop: 2 }}>อายุ 68 ปี · ฝึกตั้งแต่ 1 มีนาคม 2568</div>

          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 12,
            background: 'linear-gradient(90deg, #FBBF24, #F59E0B)', color: '#fff',
            padding: '6px 14px', borderRadius: 999, fontWeight: 700, fontSize: 14,
          }}>
            {ic.trophy}<span>เลเวล {LEVEL}</span>
          </div>

          <div className="row" style={{ marginTop: 12, gap: 10 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: 'var(--ink-500)' }}>คะแนน</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--blue-700)' }}>{POINTS}</div>
            </div>
            <div style={{ width: 1, background: 'var(--ink-200)' }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: 'var(--ink-500)' }}>วันต่อเนื่อง</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--blue-700)' }}>{STREAK_DAYS}</div>
            </div>
            <div style={{ width: 1, background: 'var(--ink-200)' }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: 'var(--ink-500)' }}>เหรียญ</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--blue-700)' }}>{MEDALS}</div>
            </div>
          </div>
        </div>

        {/* Health profile */}
        <div className="card" style={{ marginTop: 12 }}>
          <div style={{ fontWeight: 700, marginBottom: 12 }}>ข้อมูลสุขภาพ</div>
          <ListRow icon="🏥" title="ปัญหาการกลืน (Dysphagia)" detail="ระดับเบา" />
          <ListRow icon="🗣" title="ปัญหาการพูด" detail="ไม่มี" />
          <ListRow icon="📋" title="แพทย์ผู้ดูแล" detail="นพ.สมชาย" />
          <ListRow icon="📅" title="นัดตรวจครั้งต่อไป" detail="15 มิ.ย." last />
        </div>

        {/* Menu */}
        <div className="card" style={{ marginTop: 12, padding: 0, overflow: 'hidden' }}>
          <MenuRow icon="🎯" label="เป้าหมายการฝึก" detail={`${TODAY_GOAL.total} ท่า/วัน`} />
          <MenuRow icon="📊" label="ประวัติการฝึก" onClick={() => go('progress')} />
          <MenuRow icon="🏅" label="เหรียญและรางวัล" detail={`${MEDALS} รายการ`} />
          <MenuRow icon="🔔" label="การแจ้งเตือน" detail="เปิด" />
          <MenuRow icon="👨‍⚕️" label="แบ่งปันให้คุณหมอ" />
          <MenuRow icon="🛡" label="ข้อมูลส่วนตัว" />
          <MenuRow icon="⚙️" label="ตั้งค่าแอป" onClick={() => go('settings')} />
          <MenuRow icon="🔑" label="โหมดผู้ดูแล" onClick={() => go('admin')} last />
        </div>

        <button className="btn-secondary" style={{ width: '100%', marginTop: 14, color: '#DC2626', borderColor: '#FCA5A5' }}>ออกจากระบบ</button>
      </div>
    </div>
  );
}

function ListRow({ icon, title, detail, last }) {
  return (
    <div className="row" style={{
      padding: '10px 0', gap: 12,
      borderBottom: last ? 'none' : '1px solid var(--ink-200)',
    }}>
      <div style={{ fontSize: 20 }}>{icon}</div>
      <div style={{ flex: 1, fontSize: 15 }}>{title}</div>
      <div style={{ fontSize: 13, color: 'var(--ink-500)', fontWeight: 600 }}>{detail}</div>
    </div>
  );
}

function MenuRow({ icon, label, detail, onClick, last }) {
  return (
    <button onClick={onClick} style={{
      display: 'flex', alignItems: 'center', gap: 12, width: '100%',
      padding: '14px 16px', background: 'transparent', border: 'none',
      borderBottom: last ? 'none' : '1px solid var(--ink-100)',
      textAlign: 'left', fontFamily: 'inherit',
    }}>
      <div style={{ fontSize: 22, width: 28, textAlign: 'center' }}>{icon}</div>
      <div style={{ flex: 1, fontSize: 15, fontWeight: 600 }}>{label}</div>
      {detail && <div style={{ fontSize: 13, color: 'var(--ink-500)' }}>{detail}</div>}
      <div style={{ color: 'var(--ink-300)' }}>{ic.chevR}</div>
    </button>
  );
}
Object.assign(window, { ProfileScreen });

// ─── Settings ──────────────────────────────────────────────────
function SettingsScreen({ go }) {
  const [voice, setVoice] = React.useState(true);
  const [countdown, setCountdown] = React.useState(true);
  const [music, setMusic] = React.useState(false);
  const [vibrate, setVibrate] = React.useState(true);
  const [fontSize, setFontSize] = React.useState('large');
  const [voiceType, setVoiceType] = React.useState('female');

  return (
    <div className="screen" style={{ padding: '0 0 24px' }}>
      <div className="app-header">
        <button className="back" onClick={() => go('profile')}>{ic.back}</button>
        <div className="h-page">ตั้งค่า</div>
        <div style={{ width: 44 }} />
      </div>

      <div style={{ padding: '0 16px' }}>
        <SettingsSection title="เสียงและการแจ้งเตือน">
          <ToggleRow icon="🔊" title="เสียงแนะนำท่า" subtitle="อธิบายวิธีทำแต่ละท่า" value={voice} onChange={setVoice} />
          <ToggleRow icon="🎵" title="เสียงนับถอยหลัง" subtitle="ช่วยควบคุมเวลาในการฝึก" value={countdown} onChange={setCountdown} />
          <ToggleRow icon="🎶" title="เสียงดนตรีประกอบ" subtitle="สร้างบรรยากาศผ่อนคลาย" value={music} onChange={setMusic} />
          <ToggleRow icon="📳" title="สั่นเมื่อจบท่า" value={vibrate} onChange={setVibrate} last />
        </SettingsSection>

        <SettingsSection title="ประเภทเสียง">
          <RadioRow title="เสียงผู้หญิง (สมศรี)" value="female" current={voiceType} onChange={setVoiceType} />
          <RadioRow title="เสียงผู้ชาย (สมชาย)" value="male" current={voiceType} onChange={setVoiceType} />
          <RadioRow title="เสียงเด็ก (น้องใหม่)" value="kid" current={voiceType} onChange={setVoiceType} last />
        </SettingsSection>

        <SettingsSection title="ขนาดตัวอักษร">
          <div className="row" style={{ gap: 8, padding: '12px 16px' }}>
            {[
              { id: 'normal', label: 'ปกติ', size: 14 },
              { id: 'large',  label: 'ใหญ่', size: 18 },
              { id: 'xlarge', label: 'ใหญ่มาก', size: 22 },
            ].map(opt => (
              <button key={opt.id} onClick={() => setFontSize(opt.id)} style={{
                flex: 1, padding: '10px 8px',
                background: fontSize === opt.id ? 'var(--blue-600)' : '#fff',
                color: fontSize === opt.id ? '#fff' : 'var(--ink-700)',
                border: '1.5px solid ' + (fontSize === opt.id ? 'var(--blue-600)' : 'var(--ink-200)'),
                borderRadius: 12, fontSize: opt.size, fontWeight: 600, fontFamily: 'inherit',
              }}>{opt.label}</button>
            ))}
          </div>
        </SettingsSection>

        <SettingsSection title="ระดับความยากเริ่มต้น">
          <div className="row" style={{ gap: 8, padding: '12px 16px' }}>
            {[
              { id: 'easy', label: 'ง่าย',     bg: '#DCFCE7', fg: '#166534', stars: 1 },
              { id: 'medium', label: 'ปานกลาง', bg: '#FEF3C7', fg: '#854D0E', stars: 2 },
              { id: 'hard', label: 'ยาก',       bg: '#FEE2E2', fg: '#991B1B', stars: 3 },
            ].map(opt => (
              <div key={opt.id} style={{
                flex: 1, padding: '12px 8px',
                background: opt.bg, color: opt.fg,
                borderRadius: 12, textAlign: 'center', fontWeight: 700, fontSize: 14,
              }}>
                <div style={{ fontSize: 14, color: '#F59E0B' }}>
                  {Array.from({ length: opt.stars }).map((_, i) => <span key={i}>★</span>)}
                </div>
                <div style={{ marginTop: 2 }}>{opt.label}</div>
              </div>
            ))}
          </div>
        </SettingsSection>

        <SettingsSection title="เกี่ยวกับ">
          <MenuRow icon="ℹ️" label="วิธีใช้แอป" />
          <MenuRow icon="📞" label="ติดต่อสนับสนุน" />
          <MenuRow icon="⭐" label="ให้คะแนนแอป" />
          <MenuRow icon="📜" label="เงื่อนไขการใช้งาน" last />
        </SettingsSection>

        <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--ink-500)', marginTop: 18 }}>
          faceTrain เวอร์ชัน 1.0.0
        </div>
      </div>
    </div>
  );
}

function SettingsSection({ title, children }) {
  return (
    <div style={{ marginTop: 16 }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-500)', textTransform: 'uppercase', letterSpacing: 0.5, padding: '0 4px 8px' }}>{title}</div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>{children}</div>
    </div>
  );
}

function ToggleRow({ icon, title, subtitle, value, onChange, last }) {
  return (
    <div className="row" style={{
      padding: '14px 16px', gap: 12,
      borderBottom: last ? 'none' : '1px solid var(--ink-100)',
    }}>
      <div style={{ fontSize: 22, width: 28, textAlign: 'center' }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 15, fontWeight: 600 }}>{title}</div>
        {subtitle && <div style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 2 }}>{subtitle}</div>}
      </div>
      <button onClick={() => onChange(!value)} style={{
        width: 52, height: 30, borderRadius: 999, border: 'none',
        background: value ? 'var(--blue-600)' : '#CBD5E1',
        position: 'relative', transition: 'background .2s',
      }}>
        <div style={{
          position: 'absolute', top: 3, left: value ? 25 : 3,
          width: 24, height: 24, borderRadius: '50%', background: '#fff',
          transition: 'left .2s',
          boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        }} />
      </button>
    </div>
  );
}

function RadioRow({ title, value, current, onChange, last }) {
  const active = value === current;
  return (
    <button onClick={() => onChange(value)} style={{
      display: 'flex', alignItems: 'center', gap: 12, width: '100%',
      padding: '14px 16px', background: 'transparent', border: 'none',
      borderBottom: last ? 'none' : '1px solid var(--ink-100)',
      textAlign: 'left', fontFamily: 'inherit', cursor: 'pointer',
    }}>
      <div style={{ flex: 1, fontSize: 15, fontWeight: 500 }}>{title}</div>
      <div style={{
        width: 22, height: 22, borderRadius: '50%',
        border: '2px solid ' + (active ? 'var(--blue-600)' : 'var(--ink-300)'),
        display: 'grid', placeItems: 'center',
      }}>
        {active && <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--blue-600)' }} />}
      </div>
    </button>
  );
}
Object.assign(window, { SettingsScreen });
