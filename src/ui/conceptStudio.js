export function openConceptStudioModal() {
  const modal = document.getElementById('concept-modal');
  if (modal) modal.classList.remove('hidden');
  drawProceduralConceptPlate('guardian');
}

export function closeConceptStudioModal() {
  const modal = document.getElementById('concept-modal');
  if (modal) modal.classList.add('hidden');
}

export function onChangeConceptSubject(subject) {
  drawProceduralConceptPlate(subject);
}

export function drawProceduralConceptPlate(subject) {
  const c = document.getElementById('concept-art-canvas');
  if (!c) return;
  const ctx = c.getContext('2d');
  const w = c.width, h = c.height;

  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  skyGrad.addColorStop(0, '#0c347a');
  skyGrad.addColorStop(0.65, '#3278cf');
  skyGrad.addColorStop(1, '#dcf0ff');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#fffbeb';
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.arc(60 + i * 75, h - 40 + (i % 2) * 12, 46, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#4d7c0f';
  ctx.beginPath();
  ctx.ellipse(w / 2, h + 10, 220, 95, 0, Math.PI, Math.PI * 2);
  ctx.fill();

  const cap = document.getElementById('concept-art-caption');
  if (subject === 'guardian') {
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.arc(w / 2, h - 95, 42, 0, Math.PI * 2);
    ctx.arc(w / 2, h - 148, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(w / 2 + 8, h - 182, 26, 10);
    if (cap) cap.textContent = 'Concept Plate I: Ancient chubby Guardian robot overgrown with moss, half-open sleepy eyes, and fluttering red ribbon bow.';
  } else if (subject === 'clouds') {
    if (cap) cap.textContent = 'Concept Plate II: 3D FBM volumetric cumulus sea—5-band hand-painted cel shading with silver-lining forward scattering.';
  } else if (subject === 'secrets') {
    ctx.fillStyle = '#ea580c';
    ctx.beginPath();
    ctx.arc(w / 2 - 70, h - 75, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(w / 2 + 70, h - 80, 12, 0, Math.PI * 2);
    ctx.fill();
    if (cap) cap.textContent = 'Concept Plate III: The russet Fox, the Rose under her crystal bell jar, and the Pilot’s biplane in the clover.';
  } else {
    if (cap) cap.textContent = 'Concept Plate IV: Vaulted Stone Sky-Viaduct with the Steam-Spirit Locomotive, Floating Sanctuary Archipelagos, and Waterfalls.';
  }
}
