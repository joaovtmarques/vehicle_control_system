import fs from "fs";
import path from "path";
import PizZip from "pizzip";
import Docxtemplater from "docxtemplater";
import { getOmSuAbbreviation } from "./omsu";
import { getRankAbbreviation } from "./rank";

interface SealData {
  rank: string;
  warName: string;
  company: string;
  number: string;
  plate: string;
  type: "carro" | "moto" | string;
}

export async function generateSealDocx(data: SealData) {
  const templatePath = path.join(
    process.cwd(),
    "public",
    "models",
    `selo_${data.type}_6bi_2025.docx`
  );

  const content = fs.readFileSync(templatePath, "binary");

  const zip = new PizZip(content);
  const doc = new Docxtemplater(zip, {
    paragraphLoop: true,
    linebreaks: true,
  });

  doc.render({
    rank: getRankAbbreviation(data.rank),
    warName: data.warName,
    omSu: getOmSuAbbreviation(data.company),
    sealNumber: data.number,
    plate: data.plate,
  });

  const buffer = doc.getZip().generate({
    type: "nodebuffer",
    compression: "DEFLATE",
  });

  const fileName = `selo_${data.rank}_${data.warName}_${data.number}.docx`;

  return { buffer, fileName };
}
