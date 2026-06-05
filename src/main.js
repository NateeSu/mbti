import * as THREE from 'three';
import './styles.css';

const axes = [
  {
    key: 'EI',
    left: 'E',
    right: 'I',
    title: 'พลังงาน: Extraversion / Introversion',
    summary:
      'E มักเติมพลังจากการมีปฏิสัมพันธ์และการคิดออกเสียง ส่วน I มักเติมพลังจากพื้นที่ส่วนตัวและการทบทวนภายใน',
  },
  {
    key: 'SN',
    left: 'S',
    right: 'N',
    title: 'การรับข้อมูล: Sensing / Intuition',
    summary:
      'S สนใจข้อเท็จจริง รายละเอียด และประสบการณ์ตรง ส่วน N สนใจรูปแบบ ความเป็นไปได้ และภาพรวม',
  },
  {
    key: 'TF',
    left: 'T',
    right: 'F',
    title: 'การตัดสินใจ: Thinking / Feeling',
    summary:
      'T ให้น้ำหนักกับตรรกะ หลักการ และความสอดคล้อง ส่วน F ให้น้ำหนักกับคุณค่า ผู้คน และผลกระทบทางความสัมพันธ์',
  },
  {
    key: 'JP',
    left: 'J',
    right: 'P',
    title: 'วิธีจัดการโลกภายนอก: Judging / Perceiving',
    summary:
      'J ชอบความชัดเจน แผน และการปิดงาน ส่วน P ชอบความยืดหยุ่น การเปิดทางเลือก และการปรับตามสถานการณ์',
  },
];

const questions = [
  ['EI', 'E', 'เวลาคิดงานใหม่ ๆ ฉันมักอยากคุยกับคนอื่นเพื่อให้ความคิดเดินหน้า'],
  ['EI', 'I', 'หลังเจอผู้คนจำนวนมาก ฉันต้องการเวลาสงบ ๆ เพื่อชาร์จพลัง'],
  ['EI', 'E', 'ฉันสบายใจกับการเริ่มบทสนทนาหรือเข้าหาคนใหม่ก่อน'],
  ['EI', 'I', 'ฉันมักเข้าใจความคิดของตัวเองดีที่สุดเมื่อได้เขียนหรือคิดเงียบ ๆ'],
  ['EI', 'E', 'งานกลุ่มที่มีการแลกเปลี่ยนเร็ว ๆ ทำให้ฉันมีพลัง'],
  ['EI', 'I', 'ฉันมักเลือกสังเกตและฟังก่อนจะพูดในวงใหม่'],
  ['SN', 'S', 'ฉันเชื่อข้อมูลที่เห็น วัดได้ หรือพิสูจน์ได้มากกว่าการคาดเดา'],
  ['SN', 'N', 'ฉันชอบมองหา pattern และความหมายที่ซ่อนอยู่หลังข้อมูล'],
  ['SN', 'S', 'คำอธิบายที่ดีควรมีขั้นตอน ตัวอย่างจริง และรายละเอียดชัดเจน'],
  ['SN', 'N', 'ฉันสนุกกับการคิดถึงอนาคต ไอเดียใหม่ และความเป็นไปได้หลายแบบ'],
  ['SN', 'S', 'ฉันมักเริ่มจากสิ่งที่ทำได้จริงในตอนนี้ก่อนขยายภาพใหญ่'],
  ['SN', 'N', 'ฉันเบื่อง่ายถ้างานมีแต่รายละเอียดซ้ำ ๆ โดยไม่เห็นภาพรวม'],
  ['TF', 'T', 'เมื่อมีปัญหา ฉันมักแยกอารมณ์ออกเพื่อดูเหตุผลและหลักฐานก่อน'],
  ['TF', 'F', 'ฉันให้ความสำคัญกับความรู้สึกและคุณค่าของคนที่เกี่ยวข้องในการตัดสินใจ'],
  ['TF', 'T', 'ฉันรับคำวิจารณ์ตรง ๆ ได้ดี ถ้ามันช่วยให้งานดีขึ้น'],
  ['TF', 'F', 'ฉันมักสังเกตบรรยากาศและพยายามรักษาความกลมกลืนของทีม'],
  ['TF', 'T', 'ฉันชอบกฎหรือมาตรฐานที่ใช้กับทุกคนอย่างยุติธรรม'],
  ['TF', 'F', 'คำตอบที่ถูกสำหรับฉันควรทั้งสมเหตุสมผลและไม่ทำร้ายคนโดยไม่จำเป็น'],
  ['JP', 'J', 'ฉันรู้สึกโล่งใจเมื่อมีแผน กำหนดเวลา และสิ่งที่ต้องทำชัดเจน'],
  ['JP', 'P', 'ฉันทำงานได้ดีเมื่อยังมีพื้นที่ให้ปรับเปลี่ยนตามข้อมูลใหม่'],
  ['JP', 'J', 'ฉันชอบปิดงานก่อนแล้วค่อยพัก มากกว่าปล่อยให้ค้าง'],
  ['JP', 'P', 'ฉันมักเปิดทางเลือกไว้จนกว่าจะจำเป็นต้องตัดสินใจจริง ๆ'],
  ['JP', 'J', 'ตารางงานและ checklist ช่วยให้ฉันสบายใจ'],
  ['JP', 'P', 'deadline ใกล้ ๆ มักทำให้ฉันเกิดแรงและไอเดียขึ้นมา'],
];

const typeProfiles = {
  ISTJ: ['ผู้จัดระบบที่เชื่อถือได้', 'รอบคอบ รับผิดชอบ ชอบข้อมูลจริงและมาตรฐานที่ชัดเจน'],
  ISFJ: ['ผู้ดูแลที่ละเอียดอ่อน', 'ใส่ใจผู้คน จำรายละเอียดเก่ง และชอบช่วยให้ระบบรอบตัวมั่นคง'],
  INFJ: ['นักมองการณ์ไกลเชิงคุณค่า', 'มองลึก เห็นความหมาย และอยากสร้างผลกระทบที่สอดคล้องกับอุดมการณ์'],
  INTJ: ['นักวางกลยุทธ์', 'ชอบระบบ ความชัดทางเหตุผล และแผนระยะยาวที่พัฒนาได้จริง'],
  ISTP: ['นักแก้ปัญหาเชิงปฏิบัติ', 'นิ่ง คล่องตัว ชอบเข้าใจกลไกและลงมือแก้สิ่งที่อยู่ตรงหน้า'],
  ISFP: ['ผู้สร้างสรรค์ที่จริงใจกับคุณค่า', 'อ่อนโยน ยืดหยุ่น และไวต่อความงาม ประสบการณ์ และความเป็นตัวเอง'],
  INFP: ['นักอุดมคติ', 'ให้ความสำคัญกับความหมาย ความจริงใจ และการเติบโตจากภายใน'],
  INTP: ['นักวิเคราะห์ความคิด', 'อยากเข้าใจหลักการ ชอบตั้งคำถาม และสนุกกับโมเดลเชิงนามธรรม'],
  ESTP: ['นักลงสนาม', 'ตื่นตัว กล้าเสี่ยงพอเหมาะ และแก้ปัญหาเฉพาะหน้าได้ไว'],
  ESFP: ['ผู้สร้างชีวิตชีวา', 'อบอุ่น เป็นธรรมชาติ ชอบประสบการณ์ตรงและพลังของผู้คน'],
  ENFP: ['นักจุดประกายความเป็นไปได้', 'ไอเดียเยอะ มองเห็นศักยภาพ และเชื่อมโยงผู้คนกับโอกาสได้ดี'],
  ENTP: ['นักทดลองไอเดีย', 'ชอบท้าทายสมมติฐาน ถกเถียงอย่างสร้างสรรค์ และหามุมใหม่'],
  ESTJ: ['ผู้จัดการระบบ', 'ตรงไปตรงมา รับผิดชอบ ชอบจัดทรัพยากรให้เกิดผลลัพธ์ที่วัดได้'],
  ESFJ: ['ผู้ประสานความร่วมมือ', 'ใส่ใจบรรยากาศ รับผิดชอบต่อกลุ่ม และทำให้คนรู้สึกได้รับการดูแล'],
  ENFJ: ['ผู้นำเชิงพัฒนา', 'อ่านคนเก่ง สื่อสารมีพลัง และช่วยให้ทีมเติบโตไปในทิศทางเดียวกัน'],
  ENTJ: ['ผู้นำเชิงกลยุทธ์', 'ตัดสินใจชัด มองเป้าหมายใหญ่ และผลักดันระบบให้เดินหน้า'],
};

const sourceNotes = [
  'MBTI เป็นกรอบ preference ไม่ใช่การวินิจฉัยโรคหรือการวัดความสามารถ',
  'แบบทดสอบนี้เป็นเวอร์ชันเพื่อการเรียนรู้ ไม่ใช่ MBTI® Assessment ทางการ',
  'ไม่ควรใช้ผลลัพธ์เพื่อคัดเลือกงาน ตัดสินคน หรือจำกัดตัวเอง',
  'ผลลัพธ์ควรอ่านเป็นแนวโน้มบนสเปกตรัม โดยเฉพาะเมื่อคะแนนสองฝั่งใกล้กัน',
];

const sourceLinks = [
  ['Myers-Briggs Foundation: MBTI Basics', 'https://www.myersbriggs.org/my-mbti-personality-type/mbti-basics/'],
  ['Myers-Briggs Foundation: 16 Types', 'https://www.myersbriggs.org/my-mbti-personality-type/the-16-mbti-personality-types/home.htm'],
  ['Vite Static Deploy Guide', 'https://vite.dev/guide/static-deploy.html'],
  ['Vercel Vite Docs', 'https://vercel.com/docs/frameworks/frontend/vite'],
];

let answers = Array(questions.length).fill(0);
let sceneApi;

const app = document.querySelector('#root');

function getScores() {
  const scores = {
    EI: { E: 0, I: 0 },
    SN: { S: 0, N: 0 },
    TF: { T: 0, F: 0 },
    JP: { J: 0, P: 0 },
  };

  questions.forEach(([axis, side], index) => {
    scores[axis][side] += answers[index] || 0;
  });

  const type = axes
    .map((axis) => {
      const leftScore = scores[axis.key][axis.left];
      const rightScore = scores[axis.key][axis.right];
      return leftScore >= rightScore ? axis.left : axis.right;
    })
    .join('');

  return { scores, type, answered: answers.filter(Boolean).length };
}

function renderShell() {
  app.innerHTML = `
    <main>
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow">MBTI Compass</p>
          <h1>สำรวจบุคลิกภาพ 16 ไทป์ พร้อมเข็มทิศ 3D ที่ขยับตามคำตอบ</h1>
          <p>
            ทำแบบทดสอบสั้น ๆ เพื่อดูแนวโน้ม E/I, S/N, T/F และ J/P อ่านคำอธิบายละเอียดแบบเข้าใจง่าย
            และใช้ผลลัพธ์เป็นภาษาสำหรับสะท้อนตัวเอง ไม่ใช่ป้ายตัดสินตัวตนทั้งหมดของคุณ
          </p>
          <div class="hero-actions">
            <a href="#test" class="primary-action">เริ่มทำแบบทดสอบ</a>
            <a href="#learn" class="secondary-action">อ่านพื้นฐาน MBTI</a>
          </div>
        </div>
        <div class="scene-shell" aria-label="MBTI 3D personality compass">
          <div id="scene" class="scene"></div>
          <div class="scene-badge">
            <span data-result-type>ISTJ</span>
            <small data-progress>0% complete</small>
          </div>
        </div>
      </section>

      <section id="learn" class="band">
        <div class="section-head">
          <p class="eyebrow">Framework</p>
          <h2>MBTI คืออะไร</h2>
          <p>
            MBTI หรือ Myers-Briggs Type Indicator พัฒนาจากแนวคิด psychological type ของ Carl Jung
            โดย Katharine Cook Briggs และ Isabel Briggs Myers กรอบนี้อธิบาย preference 4 คู่
            ซึ่งรวมกันเป็น 16 ไทป์ จุดแข็งของมันคือภาษาที่จำง่ายสำหรับคุยเรื่องความต่างของคน
            ส่วนข้อจำกัดคือไม่ควรอ่านเป็นคำทำนายตายตัวหรือเครื่องมือคัดเลือกคน
          </p>
        </div>
        <div class="axis-grid">
          ${axes
            .map(
              (axis) => `
                <article class="axis-card">
                  <div class="axis-code"><span>${axis.left}</span><i></i><span>${axis.right}</span></div>
                  <h3>${axis.title}</h3>
                  <p>${axis.summary}</p>
                </article>
              `,
            )
            .join('')}
        </div>
      </section>

      <section id="test" class="test-layout">
        <aside class="result-panel">
          <p class="eyebrow">Your Type</p>
          <h2 data-result-type>ISTJ</h2>
          <h3 data-profile-title></h3>
          <p data-profile-copy></p>
          <div class="score-list"></div>
          <button type="button" class="reset-button">รีเซ็ตคำตอบ</button>
        </aside>

        <div class="question-panel">
          <div class="section-head compact">
            <p class="eyebrow">Assessment</p>
            <h2>แบบทดสอบ 24 ข้อ</h2>
            <p>ให้คะแนนตามความจริงในช่วงนี้ของชีวิต: 1 = ไม่ค่อยใช่, 5 = ใช่มาก</p>
          </div>
          <div class="questions">
            ${questions
              .map(
                ([axis, side, text], index) => `
                  <article class="question">
                    <div class="question-title">
                      <span>${index + 1}</span>
                      <p>${text}</p>
                    </div>
                    <div class="scale" role="radiogroup" aria-label="question ${index + 1}">
                      ${[1, 2, 3, 4, 5]
                        .map(
                          (value) => `
                            <button
                              type="button"
                              data-question="${index}"
                              data-value="${value}"
                              aria-pressed="false"
                              title="${axis} ${side}: ${value}"
                            >${value}</button>
                          `,
                        )
                        .join('')}
                    </div>
                  </article>
                `,
              )
              .join('')}
          </div>
        </div>
      </section>

      <section class="band caution">
        <div class="section-head">
          <p class="eyebrow">อ่านผลอย่างรับผิดชอบ</p>
          <h2>ใช้เป็นแผนที่ ไม่ใช่กรง</h2>
        </div>
        <div class="note-grid">
          ${sourceNotes.map((note) => `<p>${note}</p>`).join('')}
        </div>
        <div class="source-links">
          ${sourceLinks.map(([label, url]) => `<a href="${url}" target="_blank" rel="noreferrer">${label}</a>`).join('')}
        </div>
      </section>
    </main>
  `;
}

function syncResults() {
  const { scores, type, answered } = getScores();
  const progress = Math.round((answered / questions.length) * 100);
  const profile = typeProfiles[type];

  document.querySelectorAll('[data-result-type]').forEach((node) => {
    node.textContent = type;
  });
  document.querySelector('[data-profile-title]').textContent = profile[0];
  document.querySelector('[data-profile-copy]').textContent = profile[1];
  document.querySelector('[data-progress]').textContent = `${progress}% complete`;

  document.querySelector('.score-list').innerHTML = axes
    .map((axis) => {
      const leftScore = scores[axis.key][axis.left];
      const rightScore = scores[axis.key][axis.right];
      const total = leftScore + rightScore || 1;
      const leftWidth = Math.round((leftScore / total) * 100);
      return `
        <div class="score-row">
          <div><span>${axis.left}</span><span>${axis.right}</span></div>
          <div class="meter"><b style="width: ${leftWidth}%"></b></div>
          <small>${leftScore} / ${rightScore}</small>
        </div>
      `;
    })
    .join('');

  document.querySelectorAll('[data-question]').forEach((button) => {
    const index = Number(button.dataset.question);
    const value = Number(button.dataset.value);
    const active = answers[index] === value;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });

  sceneApi?.setState({ type, progress });
}

function bindEvents() {
  document.querySelector('.questions').addEventListener('click', (event) => {
    const button = event.target.closest('[data-question]');
    if (!button) return;
    answers[Number(button.dataset.question)] = Number(button.dataset.value);
    syncResults();
  });

  document.querySelector('.reset-button').addEventListener('click', () => {
    answers = Array(questions.length).fill(0);
    syncResults();
  });
}

function createCompassScene(mount) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 7);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  mount.appendChild(renderer.domElement);

  const group = new THREE.Group();
  scene.add(group);

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.25, 1),
    new THREE.MeshStandardMaterial({
      color: 0x62d2a2,
      roughness: 0.38,
      metalness: 0.18,
      emissive: 0x102820,
    }),
  );
  group.add(core);

  const ringMaterial = new THREE.MeshStandardMaterial({
    color: 0xf2c14e,
    roughness: 0.55,
    metalness: 0.22,
  });

  for (let i = 0; i < 4; i += 1) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.95 + i * 0.14, 0.018, 10, 96), ringMaterial);
    ring.rotation.x = Math.PI / 2 + i * 0.28;
    ring.rotation.y = i * 0.45;
    group.add(ring);
  }

  const dots = new THREE.Group();
  const dotMaterial = new THREE.MeshStandardMaterial({ color: 0x6aa7ff, emissive: 0x0d1b33 });
  for (let i = 0; i < 28; i += 1) {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 16), dotMaterial);
    const angle = (i / 28) * Math.PI * 2;
    const radius = 2.55 + (i % 3) * 0.2;
    dot.position.set(Math.cos(angle) * radius, Math.sin(angle * 1.7) * 0.42, Math.sin(angle) * radius);
    dots.add(dot);
  }
  group.add(dots);

  scene.add(new THREE.AmbientLight(0xffffff, 1.4));
  const light = new THREE.PointLight(0xffffff, 38);
  light.position.set(3, 3.5, 5);
  scene.add(light);

  let state = { type: 'ISTJ', progress: 0 };

  const resize = () => {
    const width = mount.clientWidth || 320;
    const height = mount.clientHeight || 320;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };

  const animate = () => {
    const t = performance.now() * 0.001;
    group.rotation.y = t * 0.34 + state.progress * 0.015;
    group.rotation.x = Math.sin(t * 0.65) * 0.18;
    core.scale.setScalar(1 + Math.sin(t * 1.4) * 0.035);
    dots.rotation.y = -t * 0.22;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  };

  window.addEventListener('resize', resize);
  resize();
  animate();

  return {
    setState(nextState) {
      state = nextState;
    },
  };
}

renderShell();
sceneApi = createCompassScene(document.querySelector('#scene'));
bindEvents();
syncResults();
