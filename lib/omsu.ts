const omsuAbbreviations: Record<string, string> = {
  BIAMV_6: "6º BI Amv",
  CIACOMAMV_12: "12º Cia Com Amv",
  PELPE_12: "12º Pel PE Amv",
  QGBDAAMV: "QG Bda Amv",
  BASEADM: "Base Adm",
  CIACMDO_12: "Cia Cmdo Bda Amv",
  CIAPREC_2: "2º Cia Prec",
};

export const getOmSuAbbreviation = (rankValue: string) => {
  return omsuAbbreviations[rankValue] || rankValue;
};
