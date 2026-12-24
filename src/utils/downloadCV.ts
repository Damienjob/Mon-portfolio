import { jsPDF } from "jspdf";
import { EXPERIENCES, EDUCATION, SKILL_CATEGORIES, CONTACT_INFO } from "../data/site";

/**
 * Génère un CV PDF propre et téléchargeable, à partir des données réelles
 * du portfolio (aucune information inventée).
 */
export function downloadCV() {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 48;
  const contentW = pageW - margin * 2;
  let y = 0;

  const NAVY: [number, number, number] = [8, 11, 18];
  const ELECTRIC: [number, number, number] = [57, 120, 255];
  const GREY: [number, number, number] = [110, 120, 140];
  const DARK: [number, number, number] = [30, 38, 56];

  const ensureSpace = (needed: number) => {
    if (y + needed > pageH - margin) {
      doc.addPage();
      y = margin;
    }
  };

  const sectionTitle = (title: string) => {
    ensureSpace(36);
    y += 18;
    doc.setFillColor(...ELECTRIC);
    doc.rect(margin, y - 13, 4, 16, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(...DARK);
    doc.text(title.toUpperCase(), margin + 14, y);
    y += 14;
    doc.setDrawColor(220, 226, 236);
    doc.line(margin, y, pageW - margin, y);
    y += 6;
  };

  const wrapped = (text: string, x: number, width: number, size: number, color: [number, number, number], bold = false, gap = 3) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, width);
    ensureSpace(lines.length * (size + gap) + 4);
    doc.text(lines, x, y);
    y += lines.length * (size + gap) + 4;
  };

  /* ---------- En-tête ---------- */
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, pageW, 128, "F");
  doc.setFillColor(...ELECTRIC);
  doc.rect(0, 128, pageW, 3, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  doc.setTextColor(245, 247, 250);
  doc.text("DAMIEN BABATOUNDÉ JOB", margin, 52);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12.5);
  doc.setTextColor(54, 217, 255);
  doc.text("Développeur Web & Mobile  —  Full Stack Developer", margin, 74);

  doc.setFontSize(10);
  doc.setTextColor(190, 200, 218);
  doc.text(
    `${CONTACT_INFO.email}   ·   ${CONTACT_INFO.phone}   ·   ${CONTACT_INFO.location}`,
    margin,
    96,
  );
  doc.text(`GitHub : github.com/Damienjob`, margin, 112);

  y = 158;

  /* ---------- Profil ---------- */
  sectionTitle("Profil");
  wrapped(
    "Développeur béninois, titulaire d'une Licence Professionnelle en Système Informatique et Logiciel. " +
      "Je conçois des applications web et mobiles performantes, élégantes et centrées sur l'expérience utilisateur, " +
      "de la maquette à la mise en production. Sensible au design UI/UX, je travaille en équipe et accompagne les développeurs juniors.",
    margin,
    contentW,
    10.5,
    DARK,
  );

  /* ---------- Expériences ---------- */
  sectionTitle("Expériences");
  for (const exp of EXPERIENCES) {
    ensureSpace(58);
    y += 6;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11.5);
    doc.setTextColor(...DARK);
    doc.text(exp.role, margin, y);
    const periodW = doc.getStringUnitWidth(exp.period) * (doc.getFontSize() / 1000);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(...GREY);
    doc.text(exp.period, pageW - margin - periodW, y);
    y += 15;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(...ELECTRIC);
    doc.text(`${exp.company} — ${exp.location}`, margin, y);
    y += 15;
    for (const line of exp.description) {
      wrapped(`•  ${line}`, margin + 6, contentW - 6, 10, DARK);
    }
    y += 4;
  }

  /* ---------- Compétences ---------- */
  sectionTitle("Compétences");
  for (const cat of SKILL_CATEGORIES) {
    ensureSpace(34);
    y += 4;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(...DARK);
    doc.text(`${cat.label} :`, margin, y);
    const labelW = doc.getStringUnitWidth(`${cat.label} :`) * (doc.getFontSize() / 1000);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(...GREY);
    const lines = doc.splitTextToSize(cat.items.map((i) => i.name).join("  ·  "), contentW - labelW - 10);
    doc.text(lines, margin + labelW + 10, y);
    y += lines.length * 14 + 6;
  }

  /* ---------- Formation ---------- */
  sectionTitle("Formation");
  for (const edu of EDUCATION) {
    ensureSpace(50);
    y += 6;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...DARK);
    doc.text(edu.degree, margin, y);
    const periodW = doc.getStringUnitWidth(edu.period) * (doc.getFontSize() / 1000);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(...GREY);
    doc.text(edu.period, pageW - margin - periodW, y);
    y += 15;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(...ELECTRIC);
    doc.text(`${edu.school} — ${edu.location}`, margin, y);
    y += 15;
    wrapped(edu.description, margin + 6, contentW - 6, 10, DARK);
    y += 4;
  }

  /* ---------- Pied de page ---------- */
  const total = doc.getNumberOfPages();
  for (let i = 1; i <= total; i++) {
    doc.setPage(i);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...GREY);
    doc.text(
      `Damien Babatoundé Job — Développeur Web & Mobile  ·  Page ${i}/${total}`,
      pageW / 2,
      pageH - 26,
      { align: "center" },
    );
  }

  doc.save("Damien-Babatounde-Job-CV.pdf");
}
