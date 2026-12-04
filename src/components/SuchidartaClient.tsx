"use client";

import { useState, useEffect, useMemo, useRef, useCallback } from "react";

type CompanyDoc = {
  id: string;
  sectionType: { key: string; label: string };
  fileName: string;
  fileUrl: string;
};

type CompanyTax = {
  id: string;
  fiscalYear: string;
  fileUrl: string;
  isLatest: boolean;
};

type Company = {
  id: string;
  name: string;
  logoUrl: string | null;
  establishmentYearBS: string;
  documents?: CompanyDoc[];
  taxClearances?: CompanyTax[];
};

type CompanyConfig = {
  id: string;
  nameEnglish: string;
  regLabel: string;
  vatLabel: string;
  accentColor: string;
  nameNepali: string;
  addressNepali: string;
  correspondenceNepali: string;
  chiefNameNepali: string;
  telephoneNepali: string;
  mobileNepali: string;
  consultingNature: string;
  applicantLabel: string;
  logoUrl: string;
  stampUrl: string;
  signUrl: string;
  watermarkUrl?: string;
  footerLine1: string;
  footerLine2: string;
  filePrefix: string;
  date: string;
};

const DEFAULT_COMPANIES_CONFIG: Record<string, Omit<CompanyConfig, "id">> = {
  // 1. BI Engineering
  cmsrcze8c0000jv0443e2o5aa: {
    nameEnglish: "B.I. ENGINEERING CONSULTANCY PVT.LTD.",
    regLabel: "Reg. No. : - 220300/076/077",
    vatLabel: "Vat. No. :- 609586655",
    accentColor: "#111827",
    nameNepali: "बि. आई. ईन्जिनियरिङ्ग कन्सल्टेन्सी प्रा. लि.",
    addressNepali: "काठमाण्डौ",
    correspondenceNepali: "काठमाण्डौ",
    chiefNameNepali: "बिनोद शाह",
    telephoneNepali: "",
    mobileNepali: "९८४८६६०३९३",
    consultingNature: "तालिम र परामर्श सेवा सम्बन्धी",
    applicantLabel: "बिनोद शाह",
    logoUrl: "/suchidarta/extracted/bi_image1.jpeg",
    stampUrl: "/suchidarta/extracted/bi_image1.jpeg",
    signUrl: "/suchidarta/extracted/bi_image2.png",
    footerLine1: "Tokha Municipality-07, Kathmandu, Nepal",
    footerLine2: "E-mail:- biconsultancy2076@gmail.com  Ph.:- +977-9860133281",
    filePrefix: "BI Suchidarta For",
    date: "२०८३/०४/०५",
  },
  // 2. Netreshwori Engineering
  cmsrcjmk10001l10424k4dtiv: {
    nameEnglish: "NETRESHWORI ENGINEERING CONSULTANCY [P] Ltd.",
    regLabel: "Reg. No. : - 148054/72/073",
    vatLabel: "",
    accentColor: "#0c3c6e",
    nameNepali: "नेत्रेश्वरी ईन्जिनियरिङ्ग कन्सल्टेन्सी प्रा. लि.",
    addressNepali: "काठमाण्डौ",
    correspondenceNepali: "काठमाण्डौ",
    chiefNameNepali: "भक्त राज जोशी",
    telephoneNepali: "",
    mobileNepali: "९८५१२१७१५२",
    consultingNature: "तालिम र परामर्श सेवा सम्बन्धी",
    applicantLabel: "भक्त राज जोशी",
    logoUrl: "/suchidarta/extracted/netreshwori_image4.jpeg",
    stampUrl: "/suchidarta/extracted/netreshwori_image2.png",
    signUrl: "/suchidarta/extracted/netreshwori_image3.png",
    watermarkUrl: "/suchidarta/extracted/netreshwori_image4.jpeg",
    footerLine1: "Tokha Municipality-12, Kathmandu, Nepal",
    footerLine2: "E-mail:- netreshworiconsultancy@gmail.com  Ph.:- +977-9851217152",
    filePrefix: "Suchidarta of Netreshwori for",
    date: "२०८३/०४/०६",
  },
  // 3. Diligent Engineering
  cmu2bv64v0000la04vx9ei2x3: {
    nameEnglish: "DILIGENT ENGINEERING Solution (P) Ltd.",
    regLabel: "Reg. No. : - 307731/079/080",
    vatLabel: "VAT No. : - 610452840",
    accentColor: "#0e4d7a",
    nameNepali: "डिलिजेन्ट ईन्जिनियरिङ्ग सोलुसन प्रा. लि.",
    addressNepali: "काठमाण्डौ",
    correspondenceNepali: "काठमाण्डौ",
    chiefNameNepali: "उमेश जोशी",
    telephoneNepali: "",
    mobileNepali: "९८५१३४४४६०",
    consultingNature: "तालिम र परामर्श सेवा सम्बन्धी",
    applicantLabel: "उमेश जोशी",
    logoUrl: "/suchidarta/extracted/diligent_image3.png",
    stampUrl: "/suchidarta/extracted/diligent_image1.jpeg",
    signUrl: "/suchidarta/extracted/diligent_image2.png",
    watermarkUrl: "/suchidarta/extracted/diligent_image3.png",
    footerLine1: "Anamnagar, Kathmandu, Nepal",
    footerLine2: "Email : - dengineeringsolution@gmail.com  Mob: - +977-9851344460",
    filePrefix: "Diligent Suchidarta For",
    date: "२०८३/०४/१२",
  },
  // 4. Mastamandali Engineering
  cmsrd0y4d0001jv04qlh0pa52: {
    nameEnglish: "MASTAMANDALI ENGINEERING CONSULTANCY (P) Ltd.",
    regLabel: "Reg. No. : - 151887/072/073",
    vatLabel: "",
    accentColor: "#1e3a8a",
    nameNepali: "मष्टमण्डली ईन्जिनियरिङ्ग कन्सल्टेन्सी प्रा. लि.",
    addressNepali: "काठमाण्डौ",
    correspondenceNepali: "काठमाण्डौ",
    chiefNameNepali: "सुजन सिंखडा",
    telephoneNepali: "",
    mobileNepali: "९८५१२१७१९०",
    consultingNature: "ईन्जिनियरिङ्ग, सर्भे, डिजाइन, तालिम तथा परामर्श सेवा सम्बन्धी",
    applicantLabel: "सुजन सिंखडा",
    logoUrl: "/suchidarta/extracted/mastamandali_image4.jpeg",
    stampUrl: "/suchidarta/extracted/mastamandali_image2.png",
    signUrl: "/suchidarta/extracted/mastamandali_image3.png",
    watermarkUrl: "/suchidarta/extracted/mastamandali_image4.jpeg",
    footerLine1: "Nagarjun Municipality-4, Bafal, Kathmandu, Nepal",
    footerLine2: "E-Mail:- Simkhadasujan30@gmail.com  Mob: - +977-9851217190",
    filePrefix: "Mastamandali Suchidarta For",
    date: "२०८३/०४/०४",
  },
  // 5. Midas Engineering
  cmsyc4dd80000jx04khgkqvz6: {
    nameEnglish: "MIDAS ENGINEERING CONSULTANT",
    regLabel: "Registration No: 195373/075/076",
    vatLabel: "Vat No : 606636461",
    accentColor: "#1f2937",
    nameNepali: "मिडास ईन्जिनियरिङ्ग कन्सल्टेन्ट प्रा. लि.",
    addressNepali: "काठमाण्डौ",
    correspondenceNepali: "काठमाण्डौ",
    chiefNameNepali: "सुरेश बंशी ठकुरी",
    telephoneNepali: "",
    mobileNepali: "९८४१५४१०४९",
    consultingNature: "तालिम र परामर्श सेवा सम्बन्धी",
    applicantLabel: "सुरेश बंशी ठकुरी",
    logoUrl: "/suchidarta/extracted/midas_image1.png",
    stampUrl: "/suchidarta/extracted/midas_image1.png",
    signUrl: "/suchidarta/extracted/midas_image2.png",
    footerLine1: "Address :- Bafal, Kathmandu",
    footerLine2: "Email :- sbthakuri2015@gmail.com",
    filePrefix: "Midas Suchidarta For",
    date: "२०८३/०४/०७",
  },
  // 6. Hints Consult
  cmuxm3q2r0000kz04wznn2nwb: {
    nameEnglish: "HINTS CONSULT PVT. LTD.",
    regLabel: "Regd. No.: 144183/072/073",
    vatLabel: "PAN No.: 603581874",
    accentColor: "#1e293b",
    nameNepali: "हिन्ट्स कन्सल्ट प्रा.लि.",
    addressNepali: "टोखा न.पा.–३, गोगंबु, काठमाण्डौं",
    correspondenceNepali: "टोखा–१०, बसुन्धारा, काठमाण्डौं",
    chiefNameNepali: "ई. पंकज न्यौपाने",
    telephoneNepali: "९८४९३६५७७४",
    mobileNepali: "९८४९३६५७७४",
    consultingNature:
      "भौतिक पूर्वाधारहरुको इन्जिनियरिङ सर्भे, डिजाइन, लागत इस्टिमेट, डि.पि.आर. (DPR) तयार, भू–उपयोग योजना, MTMP, आवधिक योजना, IEE/EIA, क्षमता अभिबृद्धि योजना, GESI Audit, डिजिटल प्रोफाइल तयार, अध्ययन तथा अनुसन्धान साथै भौतिक पूर्वाधार सम्बन्धी सम्पूर्ण परामर्श कार्यहरु ।",
    applicantLabel: "ई. पंकज न्यौपाने (अध्यक्ष / निर्देशक)",
    logoUrl: "/suchidarta/extracted/hints_stamp.png",
    stampUrl: "/suchidarta/extracted/hints_stamp.png",
    signUrl: "/suchidarta/extracted/hints_image2.png",
    footerLine1: "Tokha Municipality - 3, Kathmandu",
    footerLine2: "Email: hintsengineering@gmail.com  Ph.: 9849365774, 9851208578",
    filePrefix: "Hints Suchidarta For",
    date: "२०८३/०४/१३",
  },
};

const DEFAULT_OFFICE_UNICODE = `श्रीमान् डिभिजन प्रमुख ज्यू,\nखानेपानी तथा सरसफाई डिभिजन\nखोटाङ`;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Generates an exact single-page A4 (794x1123px) HTML document for Page 1
 * matching the official Schedule-2(a) Suchidarta layout with each company's
 * authentic letterhead, footer, stamp, signature, and crisp Devanagari font.
 */
function buildPage1HTML(
  cfg: CompanyConfig,
  officeUnicode: string,
  fiscalYear: string
): string {
  const officeLinesHtml = officeUnicode
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => `<div>${escapeHtml(l)}</div>`)
    .join("");

  const isLongConsulting = cfg.consultingNature.length > 80;
  const consultingFontSize = isLongConsulting ? "10.5px" : "12px";
  const consultingLineHeight = isLongConsulting ? "1.35" : "1.45";

  const checkSvg = `<svg width="13" height="13" viewBox="0 0 16 16" style="display:block;margin:0 auto;"><path d="M2.5 8.5L6.2 12.2L13.5 3.8" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const tickBox = (checked: boolean) =>
    `<span style="display:inline-flex;align-items:center;justify-content:center;width:22px;height:19px;border:1px solid #000000;vertical-align:middle;margin:0 5px;background:transparent;">${checked ? checkSvg : ""}</span>`;

  const watermarkHtml = cfg.watermarkUrl
    ? `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:0;">
         <img src="${cfg.watermarkUrl}" crossorigin="anonymous" style="width:430px;height:430px;object-fit:contain;opacity:0.14;" />
       </div>`
    : "";

  return `
    <div style="position:relative;width:794px;height:1123px;background:#ffffff;color:#000000;padding:28px 44px 22px 44px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;font-family:'NotoSansDevanagari','Nirmala UI',sans-serif;overflow:hidden;">
      ${watermarkHtml}
      <!-- TOP SECTION: LETTERHEAD + FORM -->
      <div style="position:relative;z-index:1;">
        <!-- COMPANY LETTERHEAD -->
        <div style="display:flex;align-items:center;gap:16px;padding-bottom:8px;">
          <div style="width:88px;height:78px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <img src="${cfg.logoUrl}" crossorigin="anonymous" style="max-width:86px;max-height:76px;object-fit:contain;" />
          </div>
          <div style="flex:1;">
            <div style="font-family:'Times New Roman',Georgia,serif;font-size:22px;font-weight:700;line-height:1.18;color:${cfg.accentColor};letter-spacing:0.2px;">
              ${escapeHtml(cfg.nameEnglish)}
            </div>
            <div style="font-family:'Times New Roman',Georgia,serif;font-size:13.5px;font-weight:700;color:#111827;margin-top:4px;display:flex;gap:18px;flex-wrap:wrap;">
              <span>${escapeHtml(cfg.regLabel)}</span>
              ${cfg.vatLabel ? `<span>${escapeHtml(cfg.vatLabel)}</span>` : ""}
            </div>
          </div>
        </div>

        <!-- HEADER DIVIDER -->
        <div style="border-top:2px solid ${cfg.accentColor};margin-bottom:8px;"></div>

        <!-- REF NO -->
        <div style="font-family:'Times New Roman',Georgia,serif;font-size:13px;font-weight:700;color:#000000;margin-bottom:6px;">
          Ref No: -
        </div>

        <!-- SCHEDULE HEADING -->
        <div style="text-align:center;line-height:1.45;margin-bottom:6px;">
          <div style="font-size:13px;font-weight:600;">अनुसूची– २(क)</div>
          <div style="font-size:12.5px;">(नियम १८ को उपनियम (१) सँग सम्बन्धित)</div>
          <div style="font-size:13px;font-weight:600;">मौजुदा सूचीमा दर्ता हुनका लागि दिइने निवेदनको ढाँचा</div>
        </div>

        <!-- DATE (RIGHT ALIGNED) -->
        <div style="text-align:right;font-size:13px;font-weight:700;margin-bottom:4px;">
          मिति : ${escapeHtml(cfg.date)}
        </div>

        <!-- OFFICE ADDRESS (LEFT ALIGNED) -->
        <div style="font-size:13px;line-height:1.45;margin-bottom:8px;font-weight:500;">
          ${officeLinesHtml}
        </div>

        <!-- SUBJECT -->
        <div style="text-align:center;font-size:13.5px;font-weight:700;margin-bottom:8px;">
          विषय: मौजुदा सूचीमा दर्ता गरी पाउँ ।
        </div>

        <!-- BODY PARAGRAPH -->
        <div style="font-size:12.5px;line-height:1.5;text-align:justify;margin-bottom:8px;">
          सार्वजनिक खरिद नियमावली, २०६४ को नियम १८ को उपनियम (१) बमोजिम तपशिलमा उल्लिखित विवरणअनुसारको पुष्ट्याइँ गर्ने कागजात संलग्न गरी मौजुदा सूचीमा दर्ता हुन यो निवेदन पेस गरेको छु ।
        </div>

        <!-- TAPASIL -->
        <div style="text-align:center;font-size:13px;font-weight:700;margin-bottom:4px;">
          तपसिल
        </div>

        <!-- SECTION 1 & 2 TABLE -->
        <table style="width:100%;border-collapse:collapse;font-size:12px;line-height:1.4;border:1px solid #000000;">
          <tbody>
            <tr>
              <td colspan="4" style="border:1px solid #000000;padding:4px 7px;font-weight:600;">
                १. मौजुदा सूचीको लागि निवेदन दिने व्यक्ति, संस्था, आपूर्तिकर्ता, निर्माण व्यवसायी, परामर्शदाता वा सेवा प्रदायकको विवरण :
              </td>
            </tr>
            <tr>
              <td style="border:1px solid #000000;padding:4px 7px;width:23%;">(क) नाम :</td>
              <td style="border:1px solid #000000;padding:4px 7px;width:30%;font-weight:600;">${escapeHtml(cfg.nameNepali)}</td>
              <td style="border:1px solid #000000;padding:4px 7px;width:23%;">(ख) ठेगाना :</td>
              <td style="border:1px solid #000000;padding:4px 7px;width:24%;">${escapeHtml(cfg.addressNepali)}</td>
            </tr>
            <tr>
              <td style="border:1px solid #000000;padding:4px 7px;">(ग) पत्राचार गर्ने ठेगाना :</td>
              <td style="border:1px solid #000000;padding:4px 7px;">${escapeHtml(cfg.correspondenceNepali)}</td>
              <td style="border:1px solid #000000;padding:4px 7px;">(घ) मुख्य व्यक्तिको नाम :</td>
              <td style="border:1px solid #000000;padding:4px 7px;font-weight:600;">${escapeHtml(cfg.chiefNameNepali)}</td>
            </tr>
            <tr>
              <td style="border:1px solid #000000;padding:4px 7px;">(ङ) टेलिफोन नं. :</td>
              <td style="border:1px solid #000000;padding:4px 7px;">${escapeHtml(cfg.telephoneNepali)}</td>
              <td style="border:1px solid #000000;padding:4px 7px;">(च) मोबाइल नं. :</td>
              <td style="border:1px solid #000000;padding:4px 7px;">${escapeHtml(cfg.mobileNepali)}</td>
            </tr>
            <tr>
              <td colspan="4" style="border:1px solid #000000;padding:4px 7px;font-weight:600;">
                २. मौजुदा सूचीमा दर्ता हुनको लागि निम्नबमोजिमको प्रमाणपत्र संलग्न गर्नुहोला ।
              </td>
            </tr>
          </tbody>
        </table>

        <!-- CHECKBOXES SECTION 2 -->
        <div style="font-size:12px;line-height:1.7;padding:6px 2px 4px 2px;">
          <div>(क) संस्था वा फर्म दर्ताको प्रमाणपत्र छ ${tickBox(true)} छैन ${tickBox(false)}</div>
          <div>(ख) नवीकरण गरिएको छ ${tickBox(true)} छैन ${tickBox(false)}</div>
          <div>(ग) मूल्य अभिवृद्धि कर वा स्थायी लेखा नम्बर दर्ताको प्रमाणपत्र छ ${tickBox(true)} छैन ${tickBox(false)}</div>
          <div>(घ) कर चुक्ताको प्रमाणपत्र छ ${tickBox(true)} छैन ${tickBox(false)}</div>
          <div style="line-height:1.55;">
            (ङ) कुन खरिदको लागि मौजुदा सूचीमा दर्ता हुन निवेदन दिने हो, सो कामको लागि इजाजत पत्र आवश्यक पर्ने भएमा सोको प्रतिलिपि छ ${tickBox(true)} छैन ${tickBox(false)}
          </div>
        </div>

        <!-- SECTION 3 TABLE -->
        <table style="width:100%;border-collapse:collapse;font-size:12px;line-height:1.4;border:1px solid #000000;margin-top:4px;">
          <tbody>
            <tr>
              <td colspan="3" style="border:1px solid #000000;padding:4px 7px;font-weight:600;">
                ३. सार्वजनिक निकायबाट हुने खरिदको लागि दर्ता हुन चाहेको प्रकृतिको विवरण :
              </td>
            </tr>
            <tr>
              <td style="border:1px solid #000000;padding:4px 7px;width:36%;vertical-align:top;">
                (क) मालसामान आपूर्ति :<br/>( मालसामानको प्रकृतिसमेत उल्लेख गर्ने)
              </td>
              <td style="border:1px solid #000000;padding:4px 7px;width:28%;vertical-align:top;"></td>
              <td style="border:1px solid #000000;padding:4px 7px;width:36%;vertical-align:top;">
                (ख) निर्माण कार्य
              </td>
            </tr>
            <tr>
              <td style="border:1px solid #000000;padding:4px 7px;vertical-align:top;">
                (ग) परामर्श सेवा : ( परामर्श सेवाको प्रकृतिसमेत उल्लेख गर्ने)
              </td>
              <td style="border:1px solid #000000;padding:4px 7px;vertical-align:top;font-weight:600;font-size:${consultingFontSize};line-height:${consultingLineHeight};">
                ${escapeHtml(cfg.consultingNature)}
              </td>
              <td style="border:1px solid #000000;padding:4px 7px;vertical-align:top;">
                (घ) अन्य सेवा : ( अन्य सेवाको प्रकृति उल्लेख गर्ने)
              </td>
            </tr>
            <tr>
              <td style="border:1px solid #000000;padding:6px 7px;vertical-align:top;height:105px;">
                <div>निवेदन दिएको मिति : <strong>${escapeHtml(cfg.date)}</strong></div>
                <div style="margin-top:6px;">आ.व. : <strong>${escapeHtml(fiscalYear)}</strong></div>
              </td>
              <td style="border:1px solid #000000;padding:4px 7px;vertical-align:top;text-align:center;">
                <div style="text-align:left;margin-bottom:2px;">फर्मको छाप :</div>
                <div style="display:flex;align-items:center;justify-content:center;height:82px;">
                  <img src="${cfg.stampUrl}" crossorigin="anonymous" style="max-width:96px;max-height:80px;object-fit:contain;" />
                </div>
              </td>
              <td style="border:1px solid #000000;padding:6px 7px;vertical-align:top;">
                <div>निवेदकको नाम : <strong>${escapeHtml(cfg.applicantLabel)}</strong></div>
                <div style="margin-top:6px;">हस्ताक्षर :</div>
                <div style="display:flex;align-items:center;justify-content:flex-start;padding-left:16px;height:48px;">
                  <img src="${cfg.signUrl}" crossorigin="anonymous" style="max-width:120px;max-height:46px;object-fit:contain;" />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- BOTTOM FOOTER -->
      <div style="position:relative;z-index:1;border-top:2px solid ${cfg.accentColor};padding-top:6px;text-align:center;font-family:'Times New Roman',Georgia,serif;font-size:12.5px;font-weight:700;color:#111827;line-height:1.4;">
        <div>${escapeHtml(cfg.footerLine1)}</div>
        <div>${escapeHtml(cfg.footerLine2)}</div>
      </div>

    </div>
  `;
}

export default function SuchidartaClient({
  companies,
}: {
  companies: Company[];
}) {
  const targetCompanies = useMemo(() => {
    return companies.filter((c) => DEFAULT_COMPANIES_CONFIG[c.id]);
  }, [companies]);

  const [sel, setSel] = useState<Set<string>>(
    new Set(targetCompanies.map((c) => c.id))
  );

  const [configs, setConfigs] = useState<Record<string, CompanyConfig>>({});

  // Common Office Address & Fiscal Year
  const [officeName, setOfficeName] = useState("Khotang");
  const [officeUnicode, setOfficeUnicode] = useState(DEFAULT_OFFICE_UNICODE);
  const [fiscalYear, setFiscalYear] = useState("२०८३/०८४");

  // Document attachment toggles
  const [attachReg, setAttachReg] = useState(true);
  const [attachVat, setAttachVat] = useState(true);
  const [attachTax, setAttachTax] = useState(true);

  // Generation & Preview status
  const [isGenerating, setIsGenerating] = useState(false);
  const [progressMsg, setProgressMsg] = useState("");
  const [previewCompanyId, setPreviewCompanyId] = useState<string | null>(null);

  const renderContainerRef = useRef<HTMLDivElement>(null);

  // Load NotoSansDevanagari font & saved dates
  useEffect(() => {
    if (!document.getElementById("noto-devanagari-font")) {
      const s = document.createElement("style");
      s.id = "noto-devanagari-font";
      s.textContent = `@font-face{font-family:'NotoSansDevanagari';src:url('/fonts/NotoSansDevanagari.ttf') format('truetype');font-weight:100 900;font-display:swap;}`;
      document.head.appendChild(s);
    }

    let savedDates: Record<string, string> = {};
    try {
      const raw = localStorage.getItem("suchi-dates-v6");
      if (raw) savedDates = JSON.parse(raw);
    } catch {}

    const initial: Record<string, CompanyConfig> = {};
    targetCompanies.forEach((c) => {
      const def = DEFAULT_COMPANIES_CONFIG[c.id];
      if (!def) return;
      initial[c.id] = {
        id: c.id,
        ...def,
        date: savedDates[c.id] || def.date,
      };
    });

    setConfigs(initial);
  }, [targetCompanies]);

  const updateCompanyDate = (companyId: string, newDate: string) => {
    setConfigs((prev) => {
      const current = prev[companyId];
      if (!current) return prev;
      const next = {
        ...prev,
        [companyId]: { ...current, date: newDate },
      };
      try {
        const dateMap: Record<string, string> = {};
        Object.values(next).forEach((v) => {
          dateMap[v.id] = v.date;
        });
        localStorage.setItem("suchi-dates-v6", JSON.stringify(dateMap));
      } catch {}
      return next;
    });
  };

  const toggleSelect = (id: string) => {
    setSel((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  };

  const selectedList = useMemo(
    () => targetCompanies.filter((c) => sel.has(c.id)),
    [targetCompanies, sel]
  );

  const getOutputFilename = (company: Company): string => {
    const cfg = configs[company.id] || DEFAULT_COMPANIES_CONFIG[company.id];
    return `${cfg.filePrefix} ${officeName}.pdf`;
  };

  // Render Page 1 HTML -> Canvas -> PDF Base64
  const renderPage1Base64 = useCallback(
    async (company: Company): Promise<string> => {
      const cfg = configs[company.id];
      if (!cfg) throw new Error("No config for company");

      const container = renderContainerRef.current;
      if (!container) throw new Error("Render container not available");

      const html = buildPage1HTML(cfg, officeUnicode, fiscalYear);
      container.innerHTML = html;

      // Ensure font and all images (logo, stamp, signature) are loaded
      await document.fonts.ready;
      const imgs = Array.from(container.querySelectorAll("img"));
      await Promise.all(
        imgs.map(
          (img) =>
            new Promise<void>((resolve) => {
              if (img.complete && img.naturalWidth > 0) return resolve();
              img.onload = () => resolve();
              img.onerror = () => resolve();
              setTimeout(resolve, 2500);
            })
        )
      );
      await new Promise((r) => setTimeout(r, 150));

      const targetEl = container.firstElementChild as HTMLElement;
      if (!targetEl) throw new Error("Render element missing");

      const { default: html2canvas } = await import("html2canvas");
      const { default: jsPDF } = await import("jspdf");

      const canvas = await html2canvas(targetEl, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
        width: 794,
        height: 1123,
        logging: false,
      });

      container.innerHTML = "";

      if (canvas.width === 0 || canvas.height === 0) {
        throw new Error("Canvas rendered empty");
      }

      const pdf = new jsPDF({ orientation: "p", unit: "mm", format: "a4" });
      const imgData = canvas.toDataURL("image/jpeg", 0.95);
      pdf.addImage(imgData, "JPEG", 0, 0, 210, 297);

      const pdfDataUri = pdf.output("datauristring");
      return pdfDataUri.split(",")[1];
    },
    [configs, officeUnicode, fiscalYear]
  );

  // Merge Page 1 with Registration + VAT + Tax Clearance
  const generateSinglePDF = async (company: Company): Promise<Blob> => {
    const page1Base64 = await renderPage1Base64(company);
    const filename = getOutputFilename(company);

    const res = await fetch("/api/suchidarta/merge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        companyId: company.id,
        page1PdfBase64: page1Base64,
        includeRegistration: attachReg,
        includeVat: attachVat,
        includeTaxClearance: attachTax,
        filename,
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `Server returned error ${res.status}`);
    }

    return await res.blob();
  };

  const handleDownloadSingle = async (company: Company) => {
    setIsGenerating(true);
    setProgressMsg(`Generating ${company.name}...`);
    try {
      const { saveAs } = await import("file-saver");
      const blob = await generateSinglePDF(company);
      saveAs(blob, getOutputFilename(company));
    } catch (err) {
      console.error(err);
      alert("Error: " + String(err));
    } finally {
      setIsGenerating(false);
      setProgressMsg("");
    }
  };

  const handleDownloadZip = async () => {
    if (selectedList.length === 0) return;
    setIsGenerating(true);
    try {
      const { default: JSZip } = await import("jszip");
      const { saveAs } = await import("file-saver");
      const zip = new JSZip();

      for (let i = 0; i < selectedList.length; i++) {
        const c = selectedList[i];
        setProgressMsg(
          `Generating ${i + 1}/${selectedList.length}: ${c.name}...`
        );
        try {
          const pdfBlob = await generateSinglePDF(c);
          zip.file(getOutputFilename(c), pdfBlob);
        } catch (err) {
          console.error(`Failed for ${c.name}:`, err);
          setProgressMsg(`Failed for ${c.name}, continuing...`);
          await new Promise((r) => setTimeout(r, 400));
        }
      }

      setProgressMsg("Packing ZIP...");
      const zipBlob = await zip.generateAsync({ type: "blob" });
      saveAs(zipBlob, `Suchidarta For ${officeName}.zip`);
    } catch (err) {
      console.error(err);
      alert("Error: " + String(err));
    } finally {
      setIsGenerating(false);
      setProgressMsg("");
    }
  };

  const previewConfig = previewCompanyId ? configs[previewCompanyId] : null;

  return (
    <div className="space-y-6">
      {/* Hidden off-screen A4 render container */}
      <div
        ref={renderContainerRef}
        style={{
          position: "fixed",
          top: 0,
          left: "-9999px",
          width: "794px",
          height: "1123px",
          background: "#ffffff",
          zIndex: -1,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      />

      {/* Top Banner */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <span>📋</span> Suchidarta Generator — {officeName}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              ६ वटै कम्पनीको आफ्नै लेटरहेड, लोगो, छाप, हस्ताक्षर तथा ४ पृष्ठको पूर्ण PDF तयार गर्नुहोस्
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-lg border border-emerald-200 font-semibold">
              ✓ 1-Page A4 Letterhead + 3 Docs
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT: Company List */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-gray-900">
              कम्पनीहरू ({selectedList.length}/{targetCompanies.length} Selected)
            </h3>
            <div className="flex items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setSel(new Set(targetCompanies.map((c) => c.id)))}
                className="text-blue-600 hover:underline font-medium"
              >
                Select All
              </button>
              <span className="text-gray-300">|</span>
              <button
                type="button"
                onClick={() => setSel(new Set())}
                className="text-gray-500 hover:underline font-medium"
              >
                Clear
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {targetCompanies.map((company) => {
              const isSelected = sel.has(company.id);
              const cfg = configs[company.id];
              const outName = getOutputFilename(company);

              return (
                <div
                  key={company.id}
                  className={`border rounded-xl p-4 transition duration-150 ${
                    isSelected
                      ? "border-blue-400 bg-white shadow-sm ring-1 ring-blue-100"
                      : "border-gray-200 bg-gray-50/60 opacity-80"
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <label className="flex items-start gap-3 cursor-pointer flex-1">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelect(company.id)}
                        className="mt-1 w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                      />
                      <div className="flex items-start gap-3">
                        {cfg?.logoUrl && (
                          <img
                            src={cfg.logoUrl}
                            alt={cfg.nameEnglish}
                            className="w-10 h-10 object-contain rounded bg-white p-0.5 border border-gray-200 shrink-0"
                          />
                        )}
                        <div>
                          <div className="font-semibold text-sm text-gray-900">
                            {cfg?.nameEnglish || company.name}
                          </div>
                          <div className="text-xs text-gray-500 mt-0.5">
                            {cfg?.nameNepali}
                          </div>
                          <div className="text-xs text-gray-500 mt-0.5">
                            Output:{" "}
                            <span className="font-mono text-blue-400 font-semibold">
                              {outName}
                            </span>
                          </div>
                        </div>
                      </div>
                    </label>

                    {/* Per-Company Date */}
                    <div className="flex items-center gap-2 bg-yellow-50 border border-yellow-200 rounded-lg p-2">
                      <label className="text-[11px] font-bold text-yellow-900 whitespace-nowrap">
                        मिति (Date):
                      </label>
                      <input
                        type="text"
                        value={cfg?.date || ""}
                        onChange={(e) =>
                          updateCompanyDate(company.id, e.target.value)
                        }
                        placeholder="२०८३/०४/०५"
                        style={{ backgroundColor: "#ffffff", color: "#111827" }}
                        className="w-28 border border-yellow-400 rounded px-2 py-1 text-xs font-semibold focus:ring-1 focus:ring-yellow-500"
                      />
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-end gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setPreviewCompanyId(company.id)}
                      className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300 px-3 py-1.5 rounded-lg font-medium transition"
                    >
                      👁️ Preview Page 1
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadSingle(company)}
                      disabled={isGenerating}
                      className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg font-semibold shadow-xs transition disabled:opacity-50"
                    >
                      📥 Download 4-Page PDF
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Settings Panel */}
        <div className="lg:col-span-5 space-y-5">
          {/* Common Office Address */}
          <div className="bg-white border-2 border-yellow-300 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                <span>🏛️</span> कार्यालयको ठेगाना (सबै ६ कम्पनीलाई एउटै)
              </h3>
              <span className="text-[11px] bg-yellow-100 text-yellow-800 font-semibold px-2 py-0.5 rounded border border-yellow-200">
                Dynamic
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Office Keyword (फाइलको नाममा):
              </label>
              <input
                type="text"
                value={officeName}
                onChange={(e) => setOfficeName(e.target.value)}
                placeholder="Khotang"
                style={{ backgroundColor: "#ffffff", color: "#111827" }}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                कार्यालय (Office Address Block):
              </label>
              <textarea
                rows={3}
                value={officeUnicode}
                onChange={(e) => setOfficeUnicode(e.target.value)}
                placeholder={`श्रीमान् डिभिजन प्रमुख ज्यू,\nखानेपानी तथा सरसफाई डिभिजन\nखोटाङ`}
                style={{ backgroundColor: "#ffffff", color: "#111827" }}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                आर्थिक वर्ष (Fiscal Year):
              </label>
              <input
                type="text"
                value={fiscalYear}
                onChange={(e) => setFiscalYear(e.target.value)}
                placeholder="२०८३/०८४"
                style={{ backgroundColor: "#ffffff", color: "#111827" }}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm font-semibold"
              />
            </div>
          </div>

          {/* Attached docs info */}
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
              <span>📎</span> जोडिने कागजातहरू
            </h3>
            <div className="space-y-2 text-xs text-gray-700">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={attachReg}
                  onChange={(e) => setAttachReg(e.target.checked)}
                  className="w-4 h-4 rounded text-blue-600"
                />
                <span>Page 2: Company Registration</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={attachVat}
                  onChange={(e) => setAttachVat(e.target.checked)}
                  className="w-4 h-4 rounded text-blue-600"
                />
                <span>Page 3: VAT/PAN Registration</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={attachTax}
                  onChange={(e) => setAttachTax(e.target.checked)}
                  className="w-4 h-4 rounded text-blue-600"
                />
                <span>Page 4: Latest Tax Clearance</span>
              </label>
            </div>
          </div>

          {/* Download Action */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={isGenerating || selectedList.length === 0}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-4 rounded-xl shadow-md transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-base"
            >
              {isGenerating ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    />
                  </svg>
                  <span>{progressMsg || "Generating..."}</span>
                </>
              ) : (
                <>
                  <span>📦</span>
                  <span>
                    Download All PDFs as ZIP ({selectedList.length} Files)
                  </span>
                </>
              )}
            </button>

            {selectedList.length === 0 && (
              <p className="text-xs text-amber-600 text-center bg-amber-50 rounded-lg py-2">
                कृपया कम्तिमा १ वटा कम्पनी छान्नुहोस्
              </p>
            )}
          </div>
        </div>
      </div>

      {/* PREVIEW MODAL */}
      {previewConfig && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setPreviewCompanyId(null)}
        >
          <div
            className="bg-gray-900 border border-gray-700 rounded-xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700">
              <div className="text-sm font-semibold text-white">
                Preview Page 1 — {previewConfig.nameEnglish}
              </div>
              <button
                type="button"
                onClick={() => setPreviewCompanyId(null)}
                className="text-xs bg-gray-700 hover:bg-gray-600 text-white px-3 py-1.5 rounded-lg"
              >
                ✕ Close
              </button>
            </div>
            <div className="overflow-auto p-4 flex justify-center bg-gray-800">
              <div
                style={{
                  transform: "scale(0.85)",
                  transformOrigin: "top center",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                }}
                dangerouslySetInnerHTML={{
                  __html: buildPage1HTML(
                    previewConfig,
                    officeUnicode,
                    fiscalYear
                  ),
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
