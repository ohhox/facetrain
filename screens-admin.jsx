// faceTrain — Admin screen for content management

function AdminScreen({ go }) {
  const [tab, setTab] = React.useState('exercises');

  return (
    <div className="screen" style={{ padding: '0 0 24px', background: '#F8FAFC', minHeight: '100%' }}>
      <div className="app-header" style={{ background: '#fff', borderBottom: '1px solid var(--ink-200)' }}>
        <button className="back" onClick={() => go('profile')}>{ic.back}</button>
        <div className="h-page">โหมดผู้ดูแล</div>
        <button className="gear">{ic.plus}</button>
      </div>

      {/* Admin pill banner */}
      <div style={{ padding: '12px 16px 0' }}>
        <div style={{
          background: 'linear-gradient(135deg, #6366F1, #4F46E5)',
          color: '#fff',
          borderRadius: 16,
          padding: '12px 14px',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(255,255,255,0.18)', display: 'grid', placeItems: 'center', fontSize: 18 }}>🛡</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, opacity: 0.85, fontWeight: 600 }}>Admin Console</div>
            <div style={{ fontSize: 15, fontWeight: 700, marginTop: 1 }}>จัดการเนื้อหาและผู้ใช้งาน</div>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, background: 'rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: 999 }}>v1.0</div>
        </div>
      </div>

      {/* Tab bar */}
      <div className="no-scrollbar" style={{ overflowX: 'auto', padding: '14px 16px 6px' }}>
        <div className="tabs" style={{ display: 'inline-flex' }}>
          {[
            { id: 'exercises', label: 'ท่าออกกำลังกาย' },
            { id: 'users',     label: 'ผู้ใช้งาน' },
            { id: 'content',   label: 'เสียงและภาพ' },
            { id: 'system',    label: 'ระบบ' },
          ].map(t => (
            <button key={t.id} className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>{t.label}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: '6px 16px' }}>
        {tab === 'exercises' && <AdminExercises />}
        {tab === 'users'     && <AdminUsers />}
        {tab === 'content'   && <AdminContent />}
        {tab === 'system'    && <AdminSystem />}
      </div>
    </div>
  );
}

function AdminExercises() {
  const [list, setList] = React.useState(EXERCISES);
  const [editingId, setEditingId] = React.useState(null);

  return (
    <div>
      <div className="row" style={{ justifyContent: 'space-between', marginTop: 4 }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16 }}>ท่าออกกำลังกายทั้งหมด</div>
          <div style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 2 }}>{list.length} ท่า · กดเพื่อแก้ไข</div>
        </div>
        <button className="btn-primary" style={{ height: 40, fontSize: 14, padding: '0 14px' }}>
          {ic.plus}<span>เพิ่มท่า</span>
        </button>
      </div>

      {/* Quick stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 12 }}>
        <AdminStat label="ใช้งาน" value={list.length} color="#16A34A" bg="#DCFCE7" />
        <AdminStat label="ฉบับร่าง" value="2" color="#D97706" bg="#FEF3C7" />
        <AdminStat label="ปิดใช้งาน" value="0" color="#64748B" bg="#F1F5F9" />
      </div>

      {/* List */}
      <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {list.map(ex => (
          <div key={ex.id} className="card" style={{ padding: 12 }}>
            <div className="row" style={{ gap: 12 }}>
              <div style={{ width: 48, height: 48, borderRadius: 10, background: 'var(--blue-50)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                <Mascot pose={ex.pose} size={42} animated={false} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="row" style={{ gap: 6 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-500)', background: 'var(--ink-100)', padding: '2px 6px', borderRadius: 6 }}>#{String(ex.no).padStart(2,'0')}</span>
                  <span style={{ fontWeight: 700, fontSize: 15 }}>{ex.name}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 4 }}>
                  {ex.group} · {ex.reps} ครั้ง · ค้าง {ex.hold || '-'} วิ
                </div>
                <div className="row" style={{ gap: 6, marginTop: 6 }}>
                  <span style={{ fontSize: 11, background: '#DCFCE7', color: '#166534', padding: '2px 8px', borderRadius: 999, fontWeight: 600 }}>● ใช้งาน</span>
                  <span className={`pill ${ex.difficulty}`}>{DIFFICULTY_LABEL[ex.difficulty].label}</span>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <button className="icon-btn ghost" style={{ width: 36, height: 36 }} aria-label="แก้ไข" onClick={() => setEditingId(ex.id)}>{ic.edit}</button>
                <button className="icon-btn ghost" style={{ width: 36, height: 36, color: '#DC2626' }} aria-label="ลบ">{ic.trash}</button>
              </div>
            </div>
            {editingId === ex.id && (
              <div style={{ marginTop: 12, padding: 12, background: 'var(--blue-50)', borderRadius: 12, border: '1px solid var(--blue-100)' }}>
                <FormField label="ชื่อท่า" value={ex.name} />
                <FormField label="คำอธิบาย" value={ex.desc} multi />
                <div className="row" style={{ gap: 8 }}>
                  <FormField label="ค้าง (วิ)" value={ex.hold} small />
                  <FormField label="ครั้ง" value={ex.reps} small />
                </div>
                <div className="row" style={{ gap: 8, marginTop: 8 }}>
                  <button className="btn-secondary" style={{ flex: 1, height: 40 }} onClick={() => setEditingId(null)}>ยกเลิก</button>
                  <button className="btn-primary" style={{ flex: 1, height: 40 }} onClick={() => setEditingId(null)}>{ic.check}<span>บันทึก</span></button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminStat({ label, value, color, bg }) {
  return (
    <div style={{
      background: '#fff', borderRadius: 12, padding: 12,
      boxShadow: 'var(--shadow-card)',
    }}>
      <div style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: color, marginRight: 6 }} />
      <span style={{ fontSize: 12, color: 'var(--ink-500)', fontWeight: 600 }}>{label}</span>
      <div style={{ fontSize: 22, fontWeight: 800, color, marginTop: 2 }}>{value}</div>
    </div>
  );
}

function FormField({ label, value, multi, small }) {
  return (
    <div style={{ flex: small ? 1 : undefined, marginBottom: 10 }}>
      <div style={{ fontSize: 12, color: 'var(--ink-500)', fontWeight: 600, marginBottom: 4 }}>{label}</div>
      {multi ? (
        <textarea defaultValue={value} rows={2} style={{
          width: '100%', padding: '8px 10px',
          border: '1.5px solid var(--ink-200)', borderRadius: 10,
          fontFamily: 'inherit', fontSize: 14, resize: 'none', background: '#fff',
        }} />
      ) : (
        <input defaultValue={value} style={{
          width: '100%', padding: '10px 12px',
          border: '1.5px solid var(--ink-200)', borderRadius: 10,
          fontFamily: 'inherit', fontSize: 14, background: '#fff',
        }} />
      )}
    </div>
  );
}

function AdminUsers() {
  const users = [
    { id: 1, name: 'สมศรี ใจดี',      age: 68, level: 3, streak: 12, last: 'วันนี้',     status: 'active' },
    { id: 2, name: 'มาลี สุขสันต์',   age: 72, level: 2, streak: 5,  last: 'เมื่อวาน',   status: 'active' },
    { id: 3, name: 'ประยุทธ์ พรหม',  age: 65, level: 4, streak: 24, last: 'วันนี้',     status: 'active' },
    { id: 4, name: 'สุดา เพชรไทย',    age: 70, level: 1, streak: 0,  last: '3 วันที่แล้ว', status: 'inactive' },
    { id: 5, name: 'เกษม รุ่งเรือง',  age: 74, level: 2, streak: 8,  last: 'วันนี้',     status: 'active' },
  ];
  return (
    <div>
      <div className="row" style={{ justifyContent: 'space-between', marginTop: 4, marginBottom: 10 }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16 }}>ผู้ใช้งานทั้งหมด</div>
          <div style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 2 }}>{users.length} คน · {users.filter(u=>u.status==='active').length} คนใช้งาน</div>
        </div>
        <button className="btn-secondary" style={{ height: 38, fontSize: 14, padding: '0 12px' }}>
          {ic.search}<span>ค้นหา</span>
        </button>
      </div>

      {/* Search bar */}
      <div className="row" style={{
        background: '#fff', borderRadius: 12, padding: '10px 14px',
        boxShadow: 'var(--shadow-card)', gap: 10, marginBottom: 12,
      }}>
        {ic.search}
        <input placeholder="ค้นหาผู้ใช้..." style={{ border: 'none', flex: 1, fontFamily: 'inherit', fontSize: 14, outline: 'none', background: 'transparent' }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {users.map(u => (
          <div key={u.id} className="card" style={{ padding: 12 }}>
            <div className="row" style={{ gap: 12 }}>
              <div className="avatar">{u.name.charAt(0)}</div>
              <div style={{ flex: 1 }}>
                <div className="row" style={{ gap: 6 }}>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{u.name}</div>
                  <span style={{
                    fontSize: 11, padding: '2px 8px', borderRadius: 999, fontWeight: 600,
                    background: u.status === 'active' ? '#DCFCE7' : '#FEE2E2',
                    color: u.status === 'active' ? '#166534' : '#991B1B',
                  }}>
                    {u.status === 'active' ? '● ใช้งาน' : '○ ไม่ใช้งาน'}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 4 }}>
                  อายุ {u.age} · เลเวล {u.level} · 🔥 {u.streak} วัน
                </div>
                <div style={{ fontSize: 11, color: 'var(--ink-500)', marginTop: 2 }}>เข้าใช้ครั้งล่าสุด: {u.last}</div>
              </div>
              <button className="icon-btn ghost" style={{ width: 36, height: 36 }}>{ic.chevR}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminContent() {
  const audio = [
    { name: 'เสียงแนะนำ - อ้าปากกว้าง',  dur: '00:08', voice: 'หญิง', count: 248 },
    { name: 'เสียงแนะนำ - หุบปาก',       dur: '00:06', voice: 'หญิง', count: 196 },
    { name: 'เสียงนับถอยหลัง 3-2-1',     dur: '00:03', voice: 'หญิง', count: 1024 },
    { name: 'เสียงดนตรี - ผ่อนคลาย',     dur: '03:24', voice: 'BGM',  count: 89 },
  ];
  return (
    <div>
      <div className="row" style={{ justifyContent: 'space-between', marginTop: 4, marginBottom: 10 }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16 }}>ไฟล์เสียงและภาพ</div>
          <div style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 2 }}>{audio.length} ไฟล์เสียง · 28 ไฟล์ภาพ</div>
        </div>
        <button className="btn-primary" style={{ height: 40, fontSize: 14, padding: '0 14px' }}>
          {ic.plus}<span>อัปโหลด</span>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
        <AdminStat label="ไฟล์เสียง" value="42" color="#2563EB" bg="#DBEAFE" />
        <AdminStat label="พื้นที่ใช้" value="128MB" color="#7C3AED" bg="#EDE9FE" />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {audio.map((a, i) => (
          <div key={i} className="card" style={{ padding: 12 }}>
            <div className="row" style={{ gap: 12 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 10,
                background: 'linear-gradient(135deg, #60A5FA, #2563EB)', color: '#fff',
                display: 'grid', placeItems: 'center', flexShrink: 0,
              }}>
                {ic.music}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 14, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{a.name}</div>
                <div className="row" style={{ gap: 10, fontSize: 11, color: 'var(--ink-500)', marginTop: 3 }}>
                  <span>⏱ {a.dur}</span>
                  <span>🎤 {a.voice}</span>
                  <span>▶ {a.count}</span>
                </div>
              </div>
              <button className="icon-btn ghost" style={{ width: 36, height: 36 }}>{ic.play}</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 14, fontWeight: 700, fontSize: 15 }}>การตั้งค่าเสียง TTS</div>
      <div className="card" style={{ marginTop: 8, padding: 0, overflow: 'hidden' }}>
        <ListRow icon="🎙" title="เครื่องสังเคราะห์เสียง" detail="Google Cloud TTS" />
        <ListRow icon="🇹🇭" title="ภาษา" detail="ไทย (th-TH)" />
        <ListRow icon="⚡" title="ความเร็วเสียง" detail="0.9x" />
        <ListRow icon="🔄" title="สร้างใหม่อัตโนมัติ" detail="เปิด" last />
      </div>
    </div>
  );
}

function AdminSystem() {
  return (
    <div>
      <div style={{ fontWeight: 700, fontSize: 16, marginTop: 4 }}>ภาพรวมระบบ</div>
      <div style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 2, marginBottom: 12 }}>สถิติและตัวชี้วัด</div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
        <AdminStat label="ผู้ใช้ทั้งหมด" value="1,248" color="#2563EB" />
        <AdminStat label="ใช้งานวันนี้" value="324" color="#16A34A" />
        <AdminStat label="ฝึกเฉลี่ย/วัน" value="6.8 ท่า" color="#F59E0B" />
        <AdminStat label="คะแนนพึงพอใจ" value="4.7 ⭐" color="#7C3AED" />
      </div>

      <div className="card">
        <div className="row" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
          <div>
            <div style={{ fontWeight: 700 }}>การใช้งานรายวัน</div>
            <div style={{ fontSize: 12, color: 'var(--ink-500)' }}>7 วันที่ผ่านมา</div>
          </div>
          <div style={{ fontSize: 12, color: 'var(--green-500)', fontWeight: 700 }}>↑ 12.4%</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, alignItems: 'end', height: 90 }}>
          {[60, 75, 68, 82, 90, 78, 95].map((v, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <div style={{ width: '100%', height: `${v}%`, background: 'linear-gradient(180deg, #60A5FA, #2563EB)', borderRadius: 6 }} />
              <div style={{ fontSize: 10, color: 'var(--ink-500)' }}>{['จ','อ','พ','พฤ','ศ','ส','อา'][i]}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ fontWeight: 700, fontSize: 15, marginTop: 16 }}>การจัดการระบบ</div>
      <div className="card" style={{ marginTop: 8, padding: 0, overflow: 'hidden' }}>
        <MenuRow icon="📦" label="สำรองข้อมูล" detail="อัตโนมัติทุกวัน" />
        <MenuRow icon="🔐" label="ความปลอดภัย" detail="2FA" />
        <MenuRow icon="🌐" label="ภาษา" detail="ไทย" />
        <MenuRow icon="🔔" label="แจ้งเตือนทั้งระบบ" />
        <MenuRow icon="📊" label="ส่งออกรายงาน" />
        <MenuRow icon="📝" label="บันทึกระบบ (logs)" last />
      </div>
    </div>
  );
}

Object.assign(window, { AdminScreen });
