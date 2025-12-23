const SECTIONS = [
    { code: "RM", name: "RM / Metal" },
    { code: "FG", name: "Finished Goods" },
  ];
  
  const PRODUCTS = {
    RM: [
      { code: "RM_WHEEL", name: "RM WHEEL" },
      { code: "RM_SHAFT", name: "RM SHAFT" },
    ],
    FG: [{ code: "FG_WHEEL", name: "FG WHEEL" }],
  };
  
  const DEFAULT_PROCESS = ["BODY", "MIX", "MOLD", "FINISH", "DRESS", "INSPECTION"];
  
  export function getSections() {
    return SECTIONS;
  }
  
  export function getProducts(sectionCode) {
    return PRODUCTS[sectionCode] || [];
  }
  
  export function getProcessTemplates(productCode) {
    // Later: load from DB/table by productCode
    // For now: simple mock template
    if (!productCode) return [];
  
    return DEFAULT_PROCESS.map((p) => ({
      processName: p,
      columns: {
        man: { status: "NORMAL" },
        material: { status: "NORMAL" },
        machine: { status: "NORMAL" },
        method: { status: "NORMAL" },
        jigTool: { status: "NORMAL" },
        other: { status: "NORMAL" },
      },
    }));
  }
  