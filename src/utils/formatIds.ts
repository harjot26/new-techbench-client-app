type UserRoleType = "superadmin" | "client" | "vendor" | "resource";

function formatRoleBasedID(ID: number, ROLE: UserRoleType) {
  if (!ID) return "";
  if (!ROLE) return `${ID}`;

  const role =
    ROLE === "superadmin"
      ? "S#"
      : ROLE === "vendor"
        ? "V#"
        : ROLE === "resource"
          ? "R#"
          : ROLE === "client"
            ? "C#"
            : "";
  const length =
    ROLE === "superadmin"
      ? 4
      : ROLE === "vendor"
        ? 4
        : ROLE === "resource"
          ? 6
          : ROLE === "client"
            ? 6
            : 0;

  const formattedNum = String(ID).toString().padStart(length, "0");

  return role + formattedNum;
}

function formatPurchaseOrderID(ID: number, role: UserRoleType | undefined) {
  if (!ID) return "";

  const text = role === "vendor" ? "POV#" : role === "client" ? "POC#" : "PO#";
  const length = 6;
  const formattedNum = ID.toString().padStart(length, "0");

  return text + formattedNum;
}

function formatInvoiceID(ID: number) {
  if (!ID) return "";

  const text = "IV#";
  const length = 5;
  const formattedNum = ID.toString().padStart(length, "0");
  return text + formattedNum;
}

function formatTimesheetID(ID: number) {
  if (!ID) return;

  const text = "T#";
  const length = 7;
  const formattedNum = ID.toString().padStart(length, "0");
  return text + formattedNum;
}

function formatQueryID(ID: number) {
  if (!ID) return;

  const text = "Q#";
  const length = 6;
  const formattedNum = ID.toString().padStart(length, "0");
  return text + formattedNum;
}

function formatEscalationID(ID: number) {
  if (!ID) return;

  const text = "E#";
  const length = 6;
  const formattedNum = ID.toString().padStart(length, "0");
  return text + formattedNum;
}

export {
  formatRoleBasedID,
  formatPurchaseOrderID,
  formatInvoiceID,
  formatTimesheetID,
  formatQueryID,
  formatEscalationID,
};
