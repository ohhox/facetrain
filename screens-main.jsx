// faceTrain — Home, ExerciseList, ExerciseDetail screens

// ─── icons ────────────────────────────────────────────────────
const ic = {
  back: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M14 4l-7 7 7 7" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  gear: <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="#334155" strokeWidth="2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="#334155" strokeWidth="2" strokeLinejoin="round"/></svg>,
  speaker: <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  play: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>,
  pause: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>,
  stop: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>,
  chevR: <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  chevL: <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  star: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 7h7l-5.5 4.5L18 22l-6-4-6 4 1.5-8.5L2 9h7z"/></svg>,
  flame: <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2s5 5 5 11a5 5 0 1 1-10 0c0-3 2-4 2-7s3-4 3-4z" fill="#F97316" stroke="#EA580C" strokeWidth="1.5"/></svg>,
  trophy: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M17 4h3v2a3 3 0 0 1-3 3M7 4H4v2a3 3 0 0 0 3 3" stroke="currentColor" strokeWidth="2"/></svg>,
  bulb: <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2a7 7 0 0 0-4 12.7V17a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2.3A7 7 0 0 0 12 2zM10 22h4" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  home: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 11l9-7 9 7v9a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>,
  run: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="13" cy="4" r="2" fill="currentColor"/><path d="M5 22l3-5 4-2-2-4 4-3 3 3 4 1" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>,
  chart: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 21h18M6 17v-6M11 17V7M16 17v-9M21 17v-4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>,
  game: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="7" width="20" height="12" rx="4" stroke="currentColor" strokeWidth="2"/><path d="M7 12h3M8.5 10.5v3M14 12h.01M17 12h.01M16 14h.01M16 10h.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>,
  user: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  search: <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="#64748B" strokeWidth="2"/><path d="M20 20l-3-3" stroke="#64748B" strokeWidth="2" strokeLinecap="round"/></svg>,
  music: <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 18V5l12-2v13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="6" cy="18" r="3" fill="currentColor"/><circle cx="18" cy="16" r="3" fill="currentColor"/></svg>,
  check: <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  plus: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/></svg>,
  trash: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  edit: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
};
Object.assign(window, { ic });

// ─── Bottom Navigation ─────────────────────────────────────────
function BottomNav({ current, go }) {
  const items = [
    { id: 'home',         label: 'หน้าแรก',     icon: ic.home },
    { id: 'exerciseList', label: 'ออกกำลังกาย', icon: ic.run },
    { id: 'progress',     label: 'ความก้าวหน้า', icon: ic.chart },
    { id: 'gameMap',      label: 'เกม',         icon: ic.game },
    { id: 'profile',      label: 'โปรไฟล์',     icon: ic.user },
  ];
  return (
    <nav className="bottom-nav">
      {items.map(it => (
        <button key={it.id} className={current === it.id ? 'active' : ''} onClick={() => go(it.id)}>
          <span className="ic">{it.icon}</span>
          <span>{it.label}</span>
        </button>
      ))}
    </nav>
  );
}
Object.assign(window, { BottomNav });

// ─── Home Screen ───────────────────────────────────────────────
function HomeScreen({ go }) {
  const pct = Math.round((TODAY_GOAL.done / TODAY_GOAL.total) * 100);
  const featured = EXERCISES[0];
  return (
    <div className="screen" style={{ padding: '8px 16px 24px' }}>
      {/* greeting row */}
      <div className="row" style={{ justifyContent: 'space-between', padding: '8px 0 18px' }}>
        <div>
          <div style={{ fontSize: 14, color: 'var(--ink-500)', fontWeight: 500 }}>สวัสดีตอนเช้า</div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>คุณสมศรี</div>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <button className="icon-btn ghost" onClick={() => go('settings')} aria-label="ตั้งค่า">{ic.gear}</button>
          <div className="avatar" onClick={() => go('profile')} style={{ cursor: 'pointer' }}>ส</div>
        </div>
      </div>

      {/* Daily goal hero card */}
      <div className="card" style={{
        padding: 18,
        background: 'linear-gradient(135deg, #2563EB 0%, #1E40AF 100%)',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', right: -30, top: -30, width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
        <div style={{ position: 'absolute', right: 30, bottom: -40, width: 90, height: 90, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 13, fontWeight: 600, opacity: 0.85, letterSpacing: 0.5 }}>เป้าหมายวันนี้</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, marginTop: 4 }}>
            <div style={{ fontSize: 36, fontWeight: 800, lineHeight: 1 }}>{TODAY_GOAL.done}</div>
            <div style={{ fontSize: 17, fontWeight: 600, opacity: 0.85, paddingBottom: 4 }}>/ {TODAY_GOAL.total} ท่า</div>
          </div>
          <div className="progress" style={{ marginTop: 12, background: 'rgba(255,255,255,0.2)' }}>
            <span style={{ width: pct + '%', background: 'linear-gradient(90deg, #FBBF24, #F59E0B)' }} />
          </div>
          <div className="row" style={{ justifyContent: 'space-between', marginTop: 10 }}>
            <div style={{ fontSize: 13, opacity: 0.9 }}>เหลืออีก {TODAY_GOAL.total - TODAY_GOAL.done} ท่า</div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.18)', padding: '4px 10px', borderRadius: 999, fontSize: 13, fontWeight: 600 }}>
              {ic.flame}<span>{STREAK_DAYS} วันต่อเนื่อง</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick start CTA */}
      <button onClick={() => go('exerciseDetail', { exerciseId: featured.id })}
        style={{
          width: '100%', marginTop: 16, border: 'none',
          background: '#fff', borderRadius: 'var(--r-lg)', padding: 16,
          display: 'flex', alignItems: 'center', gap: 14, textAlign: 'left',
          boxShadow: 'var(--shadow-card)',
        }}>
        <div className="mascot-stage" style={{ width: 72, height: 72 }}>
          <Mascot pose="openWide" size={64} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, color: 'var(--ink-500)', fontWeight: 600 }}>เริ่มท่าต่อไป</div>
          <div style={{ fontSize: 19, fontWeight: 700, marginTop: 2 }}>{featured.name}</div>
          <div style={{ fontSize: 13, color: 'var(--ink-500)', marginTop: 2 }}>ค้าง {featured.hold} วินาที · {featured.reps} ครั้ง</div>
        </div>
        <div className="icon-btn" style={{ width: 44, height: 44 }}>{ic.play}</div>
      </button>

      {/* Section: หมวดการฝึก */}
      <div className="row" style={{ justifyContent: 'space-between', marginTop: 24, marginBottom: 10 }}>
        <div className="h-section">หมวดการฝึก</div>
        <button onClick={() => go('exerciseList')} style={{ background: 'none', border: 'none', color: 'var(--blue-600)', fontSize: 14, fontWeight: 600 }}>ดูทั้งหมด</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <CategoryCard label="ปาก"        count={5} color="#DBEAFE" accent="#2563EB" mascotPose="smile" onClick={() => go('exerciseList', { group: 'ปาก' })} />
        <CategoryCard label="ลิ้น"        count={2} color="#FCE7F3" accent="#DB2777" mascotPose="tongueOut" onClick={() => go('exerciseList', { group: 'ลิ้น' })} />
        <CategoryCard label="แก้ม"        count={2} color="#FEF3C7" accent="#D97706" mascotPose="puff" onClick={() => go('exerciseList', { group: 'แก้ม' })} />
        <CategoryCard label="ขากรรไกร"   count={1} color="#DCFCE7" accent="#16A34A" mascotPose="jawCircle" onClick={() => go('exerciseList', { group: 'ขากรรไกร' })} />
      </div>

      {/* Tip card */}
      <div className="card" style={{ marginTop: 18, background: 'var(--blue-50)', border: '1px solid var(--blue-100)' }}>
        <div className="row" style={{ alignItems: 'flex-start', gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: '#fff', display: 'grid', placeItems: 'center', flexShrink: 0 }}>{ic.bulb}</div>
          <div>
            <div style={{ fontWeight: 700, color: 'var(--blue-700)' }}>เคล็ดลับวันนี้</div>
            <div style={{ fontSize: 14, color: 'var(--ink-700)', marginTop: 4, lineHeight: 1.5 }}>
              ฝึกหลังตื่นนอนช่วยให้กล้ามเนื้อพร้อมใช้งานตลอดวัน ดื่มน้ำอุ่นสักแก้วก่อนเริ่ม
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CategoryCard({ label, count, color, accent, mascotPose, onClick }) {
  return (
    <button onClick={onClick} style={{
      background: '#fff', border: 'none', borderRadius: 18, padding: 14,
      textAlign: 'left', boxShadow: 'var(--shadow-card)',
      display: 'flex', flexDirection: 'column', gap: 8,
    }}>
      <div style={{
        width: 56, height: 56, borderRadius: 14, background: color,
        display: 'grid', placeItems: 'center',
      }}>
        <Mascot pose={mascotPose} size={48} animated={false} />
      </div>
      <div>
        <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--ink-900)' }}>{label}</div>
        <div style={{ fontSize: 13, color: 'var(--ink-500)', marginTop: 2 }}>{count} ท่า</div>
      </div>
    </button>
  );
}

Object.assign(window, { HomeScreen });

// ─── Exercise List ─────────────────────────────────────────────
function ExerciseListScreen({ go, params }) {
  const groups = ['ทั้งหมด', 'ปาก', 'ลิ้น', 'แก้ม', 'ขากรรไกร'];
  const [tab, setTab] = React.useState(params?.group || 'ทั้งหมด');
  const list = tab === 'ทั้งหมด' ? EXERCISES : EXERCISES.filter(e => e.group === tab);

  return (
    <div className="screen" style={{ padding: '8px 0 24px' }}>
      <div style={{ padding: '0 16px' }}>
        <div className="row" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>เลือกท่าออกกำลังกาย</div>
            <div style={{ fontSize: 13, color: 'var(--ink-500)', marginTop: 2 }}>ทั้งหมด 10 ท่า · ทำวันละ 5-10 ท่า</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="no-scrollbar" style={{ overflowX: 'auto', margin: '12px -16px 14px', padding: '0 16px' }}>
          <div className="tabs" style={{ display: 'inline-flex' }}>
            {groups.map(g => (
              <button key={g} className={tab === g ? 'on' : ''} onClick={() => setTab(g)}>{g}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '0 16px' }}>
        {list.map(ex => <ExerciseRow key={ex.id} ex={ex} onClick={() => go('exerciseDetail', { exerciseId: ex.id })} />)}
      </div>
    </div>
  );
}

function ExerciseRow({ ex, onClick, done }) {
  const d = DIFFICULTY_LABEL[ex.difficulty];
  return (
    <button onClick={onClick} style={{
      display: 'flex', alignItems: 'center', gap: 12,
      background: '#fff', border: 'none', borderRadius: 18, padding: 12,
      textAlign: 'left', boxShadow: 'var(--shadow-card)',
    }}>
      <div style={{
        width: 64, height: 64, borderRadius: 14, background: 'var(--blue-50)',
        display: 'grid', placeItems: 'center', flexShrink: 0,
      }}>
        <Mascot pose={ex.pose} size={56} animated={false} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="row" style={{ gap: 6, alignItems: 'baseline' }}>
          <span style={{ fontSize: 13, color: 'var(--blue-600)', fontWeight: 700 }}>{String(ex.no).padStart(2, '0')}</span>
          <span style={{ fontSize: 17, fontWeight: 700, color: 'var(--ink-900)' }}>{ex.name}</span>
        </div>
        <div style={{ fontSize: 13, color: 'var(--ink-500)', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ex.benefit}</div>
        <div className="row" style={{ gap: 8, marginTop: 6 }}>
          <span className={`pill ${ex.difficulty}`}>
            {Array.from({ length: d.star }).map((_, i) => <span key={i} style={{ fontSize: 10 }}>★</span>)}
            <span>{d.label}</span>
          </span>
          <span style={{ fontSize: 12, color: 'var(--ink-500)' }}>{ex.reps} ครั้ง · ค้าง {ex.hold || '-'} วิ</span>
        </div>
      </div>
      <div style={{ color: 'var(--ink-300)', flexShrink: 0, paddingRight: 4 }}>{ic.chevR}</div>
    </button>
  );
}

Object.assign(window, { ExerciseListScreen });

// ─── Exercise Detail ───────────────────────────────────────────
function ExerciseDetailScreen({ go, params }) {
  const ex = EXERCISES.find(e => e.id === params?.exerciseId) || EXERCISES[0];
  const d = DIFFICULTY_LABEL[ex.difficulty];
  return (
    <div className="screen" style={{ padding: '0 0 24px' }}>
      <div className="app-header">
        <button className="back" onClick={() => go('exerciseList')} aria-label="ย้อนกลับ">{ic.back}</button>
        <div className="h-page">รายละเอียดท่า</div>
        <button className="gear" onClick={() => go('settings')} aria-label="ตั้งค่า">{ic.gear}</button>
      </div>

      <div style={{ padding: '0 16px' }}>
        {/* Hero card */}
        <div className="card" style={{ padding: 20 }}>
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 13, color: 'var(--blue-600)', fontWeight: 700 }}>ท่าที่ {ex.no} / 10</div>
              <div style={{ fontSize: 26, fontWeight: 800, marginTop: 2 }}>{ex.name}</div>
              <div className="row" style={{ gap: 6, marginTop: 8 }}>
                <span className={`pill ${ex.difficulty}`}>
                  {Array.from({ length: d.star }).map((_, i) => <span key={i} style={{ fontSize: 10 }}>★</span>)}
                  {d.label}
                </span>
                <span style={{ fontSize: 13, color: 'var(--ink-500)', fontWeight: 600 }}>{ex.group}</span>
              </div>
            </div>
            <button className="icon-btn ghost" aria-label="ฟังคำแนะนำ">{ic.speaker}</button>
          </div>

          {/* mascot stage */}
          <div className="mascot-stage" style={{ width: 220, height: 220, margin: '16px auto 8px' }}>
            <Mascot pose={ex.pose} size={200} />
            {/* speech cue */}
            <div style={{ position: 'absolute', left: -8, top: '38%', transform: 'translate(-100%, -50%)' }}>
              <div className="bubble left">{ex.cueShort}</div>
            </div>
          </div>

          <div style={{ textAlign: 'center', fontSize: 16, color: 'var(--ink-700)', marginTop: 6, fontWeight: 500 }}>
            {ex.desc}
          </div>

          {/* Specs */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 16 }}>
            <Spec label="ค้างไว้" value={`${ex.hold || '-'} วิ`} />
            <Spec label="ทำซ้ำ" value={`${ex.reps} ครั้ง`} />
            <Spec label="หมวด" value={ex.group} />
          </div>
        </div>

        {/* Benefit + tip */}
        <div className="card" style={{ marginTop: 12 }}>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>ประโยชน์</div>
          <div style={{ fontSize: 15, color: 'var(--ink-700)', lineHeight: 1.55 }}>{ex.benefit}</div>
        </div>

        <div className="card" style={{ marginTop: 10, background: 'var(--blue-50)', border: '1px solid var(--blue-100)' }}>
          <div className="row" style={{ alignItems: 'flex-start', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: '#fff', display: 'grid', placeItems: 'center', flexShrink: 0 }}>{ic.bulb}</div>
            <div>
              <div style={{ fontWeight: 700, color: 'var(--blue-700)' }}>เคล็ดลับ</div>
              <div style={{ fontSize: 14, color: 'var(--ink-700)', marginTop: 2, lineHeight: 1.5 }}>{ex.tip}</div>
            </div>
          </div>
        </div>

        {/* Animation preview row */}
        <div className="card" style={{ marginTop: 10 }}>
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
            <div style={{ fontWeight: 700 }}>ภาพประกอบท่า</div>
            <div className="wave" aria-hidden><span/><span/><span/><span/><span/><span/><span/></div>
          </div>
          <div className="row" style={{ gap: 8, justifyContent: 'space-between' }}>
            {[0,1,2].map(i => (
              <div key={i} style={{ flex: 1, aspectRatio: '1', borderRadius: 12, background: 'var(--blue-50)', display: 'grid', placeItems: 'center' }}>
                <Mascot pose={i === 0 ? 'neutral' : i === 2 ? 'neutral' : ex.pose} size={68} animated={false} />
              </div>
            ))}
          </div>
        </div>

        {/* Start CTA */}
        <button className="btn-primary" style={{ width: '100%', marginTop: 18, height: 60, fontSize: 19 }} onClick={() => go('session', { exerciseId: ex.id })}>
          {ic.play}<span>เริ่มฝึกท่านี้</span>
        </button>
      </div>
    </div>
  );
}

function Spec({ label, value }) {
  return (
    <div style={{
      background: 'var(--blue-50)', borderRadius: 12, padding: '10px 8px',
      textAlign: 'center',
    }}>
      <div style={{ fontSize: 12, color: 'var(--ink-500)', fontWeight: 600 }}>{label}</div>
      <div style={{ fontSize: 16, color: 'var(--blue-700)', fontWeight: 700, marginTop: 2 }}>{value}</div>
    </div>
  );
}

Object.assign(window, { ExerciseDetailScreen });
