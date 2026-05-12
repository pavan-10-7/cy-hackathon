export class EscalationEngine {

  evaluate(
    trustScore: number,
    action: string
  ) {

    const sensitiveActions = [
      "export_data",
      "change_password",
      "financial_transfer",
      "admin_access",
    ];

    const sensitive =
      sensitiveActions.includes(action);

    if (trustScore < 45 && sensitive) {

      return {
        escalate: true,
        message:
          "Behavioral confidence low. Additional verification recommended.",
      };
    }

    return {
      escalate: false,
      message:
        "Action permitted under current trust conditions.",
    };
  }
}