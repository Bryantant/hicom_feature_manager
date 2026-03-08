# Copyright (c) 2026, Hicom System and contributors

from frappe.model.document import Document


class ManufacturingFeatureManager(Document):
	# begin: auto-generated types
	# This code is auto-generated. Do not modify anything in this block.

	from typing import TYPE_CHECKING

	if TYPE_CHECKING:
		from frappe.types import DF

		enable_bom: DF.Check
		enable_job_card: DF.Check
		enable_material_request: DF.Check
		enable_production_plan: DF.Check
		enable_quality_inspection: DF.Check
		enable_stock_entry: DF.Check
		enable_subcontracting_order: DF.Check
		enable_work_order: DF.Check
	# end: auto-generated types
	pass

