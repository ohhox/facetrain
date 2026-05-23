// faceTrain — Active session screen + session complete

// ─── Session Screen ────────────────────────────────────────────
function SessionScreen({ go, params }) {
  const ex = EXERCISES.find(e => e.id === params?.exerciseId) || EXERCISES[0];
  const [rep, setRep] = React.useState(1);
  const [phase, setPhase] = React.useState('hold'); // 'hold' | 'rest'
  const [secLeft, setSecLeft] = React.useState(ex.hold || 3);
  const [running, setRunning] = React.useState(true);
  const [muted, setMuted] = React.useState(false);

  const total = ex.hold || 3;
  const restTotal = 2;

  React.useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecLeft(s => {
        if (s > 1) return s - 1;
        // transition
        if (phase === 'hold') {
          setPhase('rest');
          return restTotal;
        } else {
          // next rep
          if (rep >= ex.reps) {
            setRunning(false);
            setTimeout(() => go('sessionComplete', { exerciseId: ex.id }), 200);
            return 0;
          }
          setRep(r => r + 1);
          setPhase('hold');
          return total;
        }
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, phase, rep, ex.reps, total]);

  const progress = ((rep - 1) / ex.reps) * 100 + (phase === 'hold' ? ((total - secLeft) / total) * (100 / ex.reps) : (100 / ex.reps));
  const pct = Math.max(0, Math.min(100, progress));

  // Mascot pose: in 'rest' phase, show neutral
  const currentPose = phase === 'hold' ? ex.pose : 'neutral';

  return (
    <div className="screen" style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#fff' }}>
      <div className="app-header" style={{ padding: '4px 16px 8px' }}>
        <button className="back" onClick={() => go('exerciseDetail', { exerciseId: ex.id })} aria-label="ย้อนกลับ">{ic.back}</button>
        <div className="h-page">การออกกำลังกายกล้ามเนื้อปาก</div>
        <button className="gear" onClick={() => go('settings')} aria-label="ตั้งค่า">{ic.gear}</button>
      </div>

      <div style={{ padding: '0 16px', flex: 1, overflowY: 'auto' }}>
        {/* Exercise header */}
        <div style={{ marginTop: 4 }}>
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--ink-900)' }}>
                <span style={{ color: 'var(--blue-600)' }}>{ex.no}.</span> {ex.name}
              </div>
              <div style={{ marginTop: 6, color: 'var(--blue-700)', fontWeight: 600, fontSize: 15 }}>ทำค้างไว้ {ex.hold} วินาที</div>
              <div style={{ marginTop: 2, color: 'var(--ink-500)', fontSize: 14 }}>ทำซ้ำ {ex.reps} ครั้ง</div>
              <div style={{ marginTop: 4, fontSize: 15, fontWeight: 700 }}>
                ครั้งที่ <span style={{ color: 'var(--blue-600)' }}>{rep}</span> / {ex.reps}
              </div>
            </div>
            <button className="icon-btn" style={{ background: muted ? '#94A3B8' : undefined }} onClick={() => setMuted(m => !m)} aria-label="เสียง">{ic.speaker}</button>
          </div>
        </div>

        {/* Mascot stage with speech bubble */}
        <div style={{ position: 'relative', marginTop: 8, display: 'grid', placeItems: 'center' }}>
          <div className="mascot-stage" style={{ width: 240, height: 240 }}>
            <Mascot pose={currentPose} size={220} />
            {/* audio cue bubble */}
            {!muted && (
              <div style={{ position: 'absolute', right: -10, top: '22%', transform: 'translateX(100%)' }}>
                <div className="bubble" style={{ padding: '8px 12px' }}>
                  <div className="wave" aria-hidden><span/><span/><span/><span/><span/><span/><span/></div>
                </div>
              </div>
            )}
          </div>
          {/* big action prompt pill */}
          <div style={{
            marginTop: 12,
            background: phase === 'hold' ? 'var(--blue-600)' : 'var(--ink-300)',
            color: '#fff',
            padding: '10px 22px',
            borderRadius: 999,
            fontWeight: 700,
            fontSize: 16,
            transition: 'background .25s',
          }}>
            {phase === 'hold' ? ex.cueLong : 'พักสักครู่...'}
          </div>
        </div>

        {/* timer ring */}
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center', marginTop: 18 }}>
          <button className="icon-btn ghost" onClick={() => {
            if (rep > 1) { setRep(r => r - 1); setPhase('hold'); setSecLeft(total); }
          }} aria-label="ย้อนกลับ">{ic.chevL}</button>
          <TimerRing seconds={secLeft} total={phase === 'hold' ? total : restTotal} phase={phase} />
          <button className="icon-btn ghost" onClick={() => {
            // skip to next rep
            if (rep < ex.reps) { setRep(r => r + 1); setPhase('hold'); setSecLeft(total); }
            else go('sessionComplete', { exerciseId: ex.id });
          }} aria-label="ถัดไป">{ic.chevR}</button>
        </div>

        {/* progress */}
        <div style={{ marginTop: 18 }}>
          <div className="row" style={{ justifyContent: 'space-between', fontSize: 14, color: 'var(--ink-500)' }}>
            <div>ความคืบหน้า</div>
            <div style={{ fontWeight: 700, color: 'var(--blue-700)' }}>{Math.round(pct)}%</div>
          </div>
          <div className="progress" style={{ marginTop: 6 }}>
            <span style={{ width: pct + '%' }} />
          </div>
        </div>

        {/* tip card */}
        <div className="card" style={{ marginTop: 14, background: 'var(--blue-50)', border: '1px solid var(--blue-100)' }}>
          <div className="row" style={{ alignItems: 'flex-start', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: '#fff', display: 'grid', placeItems: 'center', flexShrink: 0 }}>{ic.bulb}</div>
            <div>
              <div style={{ fontWeight: 700, color: 'var(--blue-700)' }}>เคล็ดลับ</div>
              <div style={{ fontSize: 14, color: 'var(--ink-700)', marginTop: 2, lineHeight: 1.5 }}>{ex.tip}</div>
            </div>
          </div>
        </div>

        {/* controls */}
        <div className="row" style={{ gap: 10, marginTop: 16, justifyContent: 'space-between' }}>
          <button className="btn-secondary" onClick={() => setRunning(r => !r)} style={{ flex: 1 }}>
            {running ? ic.pause : ic.play}
            <span>{running ? 'หยุดชั่วคราว' : 'เล่นต่อ'}</span>
          </button>
          <button className="icon-btn" onClick={() => setMuted(m => !m)} aria-label="เสียง" style={{ flexShrink: 0, background: muted ? '#94A3B8' : undefined }}>{ic.speaker}</button>
          <button className="btn-danger" onClick={() => go('exerciseList')} style={{ flex: 1 }}>
            {ic.stop}<span>หยุดการฝึก</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function TimerRing({ seconds, total, phase }) {
  const r = 52;
  const C = 2 * Math.PI * r;
  const filled = (1 - seconds / total) * C;
  const color = phase === 'hold' ? '#2563EB' : '#94A3B8';
  return (
    <div style={{ position: 'relative', width: 130, height: 130 }}>
      <svg viewBox="0 0 130 130" width={130} height={130}>
        <circle cx="65" cy="65" r={r} stroke="#E2E8F0" strokeWidth="10" fill="none" />
        <circle cx="65" cy="65" r={r} stroke={color} strokeWidth="10" fill="none"
          strokeLinecap="round"
          strokeDasharray={`${C}`}
          strokeDashoffset={`${filled}`}
          transform="rotate(-90 65 65)"
          style={{ transition: 'stroke-dashoffset .9s linear, stroke .3s' }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0, display: 'grid', placeItems: 'center',
        textAlign: 'center',
      }}>
        <div>
          <div className="bignum" style={{ fontSize: 42, color }}>{seconds}</div>
          <div style={{ fontSize: 12, color: 'var(--ink-500)', fontWeight: 600, marginTop: 2 }}>วินาที</div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { SessionScreen });

// ─── Session Complete ──────────────────────────────────────────
function SessionCompleteScreen({ go, params }) {
  const ex = EXERCISES.find(e => e.id === params?.exerciseId) || EXERCISES[0];
  const nextIdx = EXERCISES.findIndex(e => e.id === ex.id) + 1;
  const next = EXERCISES[nextIdx];

  return (
    <div className="screen" style={{
      padding: '40px 24px 24px',
      background: 'linear-gradient(180deg, #EFF6FF 0%, #FFFFFF 100%)',
      minHeight: '100%',
    }}>
      <div style={{ textAlign: 'center' }}>
        <div className="pop-in" style={{
          width: 96, height: 96, margin: '0 auto', borderRadius: '50%',
          background: 'linear-gradient(135deg, #FBBF24, #F59E0B)',
          display: 'grid', placeItems: 'center',
          boxShadow: '0 12px 32px rgba(251,191,36,0.45)',
          color: '#fff',
        }}>
          <div style={{ fontSize: 48 }}>🏆</div>
        </div>
        <div style={{ fontSize: 26, fontWeight: 800, marginTop: 18 }}>เก่งมาก!</div>
        <div style={{ fontSize: 15, color: 'var(--ink-500)', marginTop: 4 }}>คุณทำท่า {ex.name} ครบ {ex.reps} ครั้งแล้ว</div>
      </div>

      <div className="card" style={{ marginTop: 24 }}>
        <div className="row" style={{ justifyContent: 'space-around', textAlign: 'center' }}>
          <Stat label="ครั้งที่ทำ" value={ex.reps} unit="ครั้ง" />
          <div style={{ width: 1, background: 'var(--ink-200)' }} />
          <Stat label="เวลา" value={Math.round((ex.hold + 2) * ex.reps / 60 * 10) / 10} unit="นาที" />
          <div style={{ width: 1, background: 'var(--ink-200)' }} />
          <Stat label="คะแนน" value="+80" unit="คะแนน" highlight />
        </div>
      </div>

      <div className="card" style={{ marginTop: 12, background: 'var(--blue-50)', border: '1px solid var(--blue-100)' }}>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 13, color: 'var(--ink-500)', fontWeight: 600 }}>เป้าหมายวันนี้</div>
            <div style={{ fontSize: 18, fontWeight: 700, marginTop: 2 }}>{TODAY_GOAL.done + 1} / {TODAY_GOAL.total} ท่า</div>
          </div>
          <div style={{ width: 80 }}>
            <div className="progress"><span style={{ width: `${((TODAY_GOAL.done + 1) / TODAY_GOAL.total) * 100}%` }} /></div>
            <div style={{ fontSize: 11, color: 'var(--ink-500)', textAlign: 'right', marginTop: 4 }}>เหลือ {TODAY_GOAL.total - TODAY_GOAL.done - 1} ท่า</div>
          </div>
        </div>
      </div>

      {next && (
        <button onClick={() => go('exerciseDetail', { exerciseId: next.id })} style={{
          width: '100%', marginTop: 12, padding: 14,
          background: '#fff', borderRadius: 18, border: 'none',
          display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left',
          boxShadow: 'var(--shadow-card)',
        }}>
          <div style={{
            width: 56, height: 56, borderRadius: 12,
            background: 'var(--blue-50)', display: 'grid', placeItems: 'center',
          }}>
            <Mascot pose={next.pose} size={48} animated={false} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: 'var(--ink-500)', fontWeight: 600 }}>ท่าต่อไป</div>
            <div style={{ fontSize: 17, fontWeight: 700, marginTop: 1 }}>{next.name}</div>
            <div style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 1 }}>ค้าง {next.hold} วิ · {next.reps} ครั้ง</div>
          </div>
          <div className="icon-btn" style={{ width: 40, height: 40 }}>{ic.play}</div>
        </button>
      )}

      <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {next && <button className="btn-primary" style={{ width: '100%', height: 56 }} onClick={() => go('session', { exerciseId: next.id })}>{ic.play}<span>ทำท่าต่อไป</span></button>}
        <button className="btn-secondary" style={{ width: '100%' }} onClick={() => go('home')}>กลับหน้าแรก</button>
      </div>
    </div>
  );
}

function Stat({ label, value, unit, highlight }) {
  return (
    <div style={{ flex: 1, padding: '4px 6px' }}>
      <div style={{ fontSize: 13, color: 'var(--ink-500)', fontWeight: 600 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 800, marginTop: 2, color: highlight ? 'var(--yellow-500)' : 'var(--ink-900)' }}>{value}</div>
      <div style={{ fontSize: 11, color: 'var(--ink-500)' }}>{unit}</div>
    </div>
  );
}

Object.assign(window, { SessionCompleteScreen });
