frappe.ui.form.on("Asset Value Adjustment", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		helper.run(frm, []);
	},
});

