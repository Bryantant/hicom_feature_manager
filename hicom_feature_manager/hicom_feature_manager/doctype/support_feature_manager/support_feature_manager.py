# Copyright (c) 2026, Hicom System and contributors

from frappe.model.document import Document


class SupportFeatureManager(Document):
	# begin: auto-generated types
	# This code is auto-generated. Do not modify anything in this block.

	from typing import TYPE_CHECKING

	if TYPE_CHECKING:
		from frappe.types import DF

		enable_issue: DF.Check
		enable_service_level_agreement: DF.Check
		enable_warranty_claim: DF.Check
	# end: auto-generated types
	pass

