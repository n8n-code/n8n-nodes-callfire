import type { INodeProperties } from 'n8n-workflow';

export const contactsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					]
				}
			},
			"options": [
				{
					"name": "Find Contacts",
					"value": "Find Contacts",
					"action": "Find contacts",
					"description": "Find user's contacts by id, contact list, or on any property name. Returns a paged list of contacts",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/contacts"
						}
					}
				},
				{
					"name": "Create Contacts",
					"value": "Create Contacts",
					"action": "Create contacts",
					"description": "Creates contacts in CallFire system. Only values from the next list can be used as external system parameter in contact creation: **NATION_BUILDER, SALES_FORCE_CONTACTS, SALES_FORCE_LEADS, SALES_FORCE_REPORTS, ZOHO, MAIL_CHIMP**. See [contacts validation rules](https://www.callfire.com/help/docs/getting-started/managing-contacts/validating-contacts#section1)",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contacts"
						}
					}
				},
				{
					"name": "Find Do Not Contacts",
					"value": "Find Do Not Contacts",
					"action": "Find do not contact (dnc) items",
					"description": "Searches for all Do Not Contact (DNC) objects created by user. These DoNotContact entries only affect calls/texts/campaigns on this account. Returns a paged list of DoNotContact objects",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/contacts/dncs"
						}
					}
				},
				{
					"name": "Add Do Not Contacts",
					"value": "Add Do Not Contacts",
					"action": "Add do not contact (dnc) numbers",
					"description": "Add or update a list of Do Not Contact (DNC) contact entries. Can toggle whether the DNCs are enabled for calls/texts.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contacts/dncs"
						}
					}
				},
				{
					"name": "Delete Do Not Contacts By Source",
					"value": "Delete Do Not Contacts By Source",
					"action": "Delete do not contact (dnc) numbers contained in source.",
					"description": "Delete Do Not Contact (DNC) contact entries contained in source.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/contacts/dncs/sources/{{$parameter[\"source\"]}}"
						}
					}
				},
				{
					"name": "Get Universal Do Not Contacts",
					"value": "Get Universal Do Not Contacts",
					"action": "Find universal do not contacts (udnc) associated with toNumber",
					"description": "Searches for a UniversalDoNotContact object for a given phone number. Shows whether inbound/outbound actions are allowed for a given number",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/contacts/dncs/universals/{{$parameter[\"toNumber\"]}}"
						}
					}
				},
				{
					"name": "Delete Do Not Contact",
					"value": "Delete Do Not Contact",
					"action": "Delete do not contact (dnc) number. If number contains commas treat as list of numbers",
					"description": "Delete a Do Not Contact (DNC) contact entry.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/contacts/dncs/{{$parameter[\"number\"]}}"
						}
					}
				},
				{
					"name": "Get Do Not Contact",
					"value": "Get Do Not Contact",
					"action": "Get do not contact (dnc)",
					"description": "Get Do Not Contact (DNC) object create by user. This DoNotContact entry only affects calls/texts/campaigns on this account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/contacts/dncs/{{$parameter[\"number\"]}}"
						}
					}
				},
				{
					"name": "Update Do Not Contact",
					"value": "Update Do Not Contact",
					"action": "Update an individual do not contact (dnc) number",
					"description": "Update a Do Not Contact (DNC) contact entry. Can toggle whether the DNC is enabled for calls/texts.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/contacts/dncs/{{$parameter[\"number\"]}}"
						}
					}
				},
				{
					"name": "Find Contact Lists",
					"value": "Find Contact Lists",
					"action": "Find contact lists",
					"description": "Searches for all contact lists which are available for the current user. Returns a paged list of contact lists",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/contacts/lists"
						}
					}
				},
				{
					"name": "Create Contact List",
					"value": "Create Contact List",
					"action": "Create contact lists",
					"description": "Creates a contact list for use with campaigns using 1 of 3 inputs. A List of Contact objects, a list of String E.164 numbers, or a list of CallFire contactIds can be used as the data source for the created contact list. After contact list is added into the CallFire system, contact lists goes through seven system safeguards that check the accuracy and consistency of the data. For example, our system checks that contact number is formatted correctly, is valid, is not duplicated in another contact list, or is not added on a specific DNC list. You can configure to keep/merge or remove contacts which do not complies these rules. If contacts were not added to a contact list after the validation, this means the data needs to be properly formatted and corrected before calling this API",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contacts/lists"
						}
					}
				},
				{
					"name": "Create Contact List From File",
					"value": "Create Contact List From File",
					"action": "Create contact list from file",
					"description": "Creates a contact list to be used with campaigns through uploading a .csv file. Returns the id of created list",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contacts/lists/upload"
						}
					}
				},
				{
					"name": "Delete Contact List",
					"value": "Delete Contact List",
					"action": "Delete a contact list",
					"description": "Deletes a contact list, included contacts will not be deleted.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/contacts/lists/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Contact List",
					"value": "Get Contact List",
					"action": "Find a specific contact list",
					"description": "Returns a single ContactList instance for a given contact list id",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/contacts/lists/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Contact List",
					"value": "Update Contact List",
					"action": "Update a contact list",
					"description": "Updates contact list instance.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/contacts/lists/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Remove Contact List Items",
					"value": "Remove Contact List Items",
					"action": "Delete contacts from a contact list",
					"description": "Deletes contacts from a contact list. List the contact ids in request to delete multiple contacts with one request.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/contacts/lists/{{$parameter[\"id\"]}}/items"
						}
					}
				},
				{
					"name": "Get Contact List Items",
					"value": "Get Contact List Items",
					"action": "Find contacts in a contact list",
					"description": "Searches for all entries in a contact list with specified id. Returns a paged list of contact entries",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/contacts/lists/{{$parameter[\"id\"]}}/items"
						}
					}
				},
				{
					"name": "Add Contact List Items",
					"value": "Add Contact List Items",
					"action": "Add contacts to a contact list",
					"description": "Adds contacts to a contact list. Available contact sources are: list of the contact entities, list of ids of existing contacts in user's account, list of phone numbers in E.164 format (11-digits)",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contacts/lists/{{$parameter[\"id\"]}}/items"
						}
					}
				},
				{
					"name": "Remove Contact List Item",
					"value": "Remove Contact List Item",
					"action": "Delete a contact from a contact list",
					"description": "Deletes a single contact from a contact list",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/contacts/lists/{{$parameter[\"id\"]}}/items/{{$parameter[\"contactId\"]}}"
						}
					}
				},
				{
					"name": "Delete Contact",
					"value": "Delete Contact",
					"action": "Delete a contact",
					"description": "Deletes a contact instance from account",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/contacts/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Contact",
					"value": "Get Contact",
					"action": "Find a specific contact",
					"description": "Returns a Contact instance for a given contact id. Deleted contacts can be still retrieved but will be marked as deleted. Deleted contacts will not be shown in search request.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/contacts/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Contact",
					"value": "Update Contact",
					"action": "Update a contact",
					"description": "Updates a single contact instance with id specified. See [contact validation rules](https://www.callfire.com/help/docs/getting-started/managing-contacts/validating-contacts#section1)",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/contacts/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Contact History",
					"value": "Get Contact History",
					"action": "Find a contact's history",
					"description": "Searches for all texts and calls attributed to a contact. Returns a list of calls and texts a contact has been involved with",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/contacts/{{$parameter[\"id\"]}}/history"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /contacts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Contacts"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "Limit fields received in response. E.g. fields: id, name or fields items (id, name), see more at [partial response](https://developers.callfire.com/docs.html#partial-response) page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Contacts"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "To set the maximum number of records to return in a paged list response. The default is 100",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Contacts"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "Offset to the start of a given page. The default is 0. Check [pagination](https://developers.callfire.com/docs.html#pagination) page for more information about pagination in CallFire API.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Contacts"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "A list of contact IDs. If the id parameter is included, the other query parameters are ignored.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Contacts"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"description": "Multiple contact numbers can be specified. If the number parameter is included, the other query parameters are ignored.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Contacts"
					]
				}
			}
		},
		{
			"displayName": "Contact List ID",
			"name": "contactListId",
			"description": "Filters contacts by a particular contact list",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "contactListId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Contacts"
					]
				}
			}
		},
		{
			"displayName": "Property Name",
			"name": "propertyName",
			"description": "Name of a contact property to search by",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "propertyName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Contacts"
					]
				}
			}
		},
		{
			"displayName": "Property Value",
			"name": "propertyValue",
			"description": "Value of a contact property to search by",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "propertyValue",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Contacts"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Contacts"
					]
				}
			}
		},
		{
			"displayName": "POST /contacts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Create Contacts"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{}",
			"description": "Represents a contact in CallFire platform. Contains info about the people you want to contact. It allows you to store a user-defined properties for each contact",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Create Contacts"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Create Contacts"
					]
				}
			}
		},
		{
			"displayName": "GET /contacts/dncs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "Limit fields received in response. E.g. fields: id, name or fields items (id, name), see more at [partial response](https://developers.callfire.com/docs.html#partial-response) page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "To set the maximum number of records to return in a paged list response. The default is 100",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "Offset to the start of a given page. The default is 0. Check [pagination](https://developers.callfire.com/docs.html#pagination) page for more information about pagination in CallFire API.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Prefix",
			"name": "prefix",
			"description": "Prefix (1-10 digits) of phone numbers",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "prefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Campaign ID",
			"name": "campaignId",
			"description": "A campaign id which was used to send a message to a DNC number",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "campaignId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Source",
			"name": "source",
			"description": "A DNC source name to search for DNCs",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "source",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Call",
			"name": "call",
			"description": "Show only Do-Not-Call numbers",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "call",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Text",
			"name": "text",
			"description": "Show only Do-Not-Text numbers",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "text",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Inbound Call",
			"name": "inboundCall",
			"description": "~",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "inboundCall",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Inbound Text",
			"name": "inboundText",
			"description": "~",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "inboundText",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"description": "~",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "POST /contacts/dncs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Add Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Call",
			"name": "call",
			"type": "boolean",
			"default": true,
			"description": "If set to true add all given numbers to Do-Not-Call list. Default value: true",
			"routing": {
				"send": {
					"property": "call",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Add Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Inbound Call",
			"name": "inboundCall",
			"type": "boolean",
			"default": true,
			"description": "~",
			"routing": {
				"send": {
					"property": "inboundCall",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Add Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Inbound Text",
			"name": "inboundText",
			"type": "boolean",
			"default": true,
			"description": "~",
			"routing": {
				"send": {
					"property": "inboundText",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Add Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Numbers",
			"name": "numbers",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of phone numbers in E.164 format (11-digit), example: 12132000384, 14142777322",
			"routing": {
				"send": {
					"property": "numbers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Add Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Source",
			"name": "source",
			"type": "string",
			"default": "",
			"description": "A list of new contact objects which need to be added. Default value: Api V2",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Add Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Text",
			"name": "text",
			"type": "boolean",
			"default": true,
			"description": "If set to true add all given numbers to Do-Not-Text list. Default value: true",
			"routing": {
				"send": {
					"property": "text",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Add Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Add Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "DELETE /contacts/dncs/sources/{source}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Delete Do Not Contacts By Source"
					]
				}
			}
		},
		{
			"displayName": "Source",
			"name": "source",
			"required": true,
			"description": "Source associated with Do Not Contact (DNC) entry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Delete Do Not Contacts By Source"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Delete Do Not Contacts By Source"
					]
				}
			}
		},
		{
			"displayName": "GET /contacts/dncs/universals/{toNumber}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Universal Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "To Number",
			"name": "toNumber",
			"required": true,
			"description": "A required destination phone number in E.164 format (11-digit). Example: 12132000384",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Universal Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "From Number",
			"name": "fromNumber",
			"description": "An optional destination/source number for DNC, specified in E.164 format (11-digit). Example: 12132000384",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fromNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Universal Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "Limit fields received in response. E.g. fields: id, name or fields items (id, name), see more at [partial response](https://developers.callfire.com/docs.html#partial-response) page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Universal Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Universal Do Not Contacts"
					]
				}
			}
		},
		{
			"displayName": "DELETE /contacts/dncs/{number}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Delete Do Not Contact"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"required": true,
			"description": "Number associated with Do Not Contact (DNC) entry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Delete Do Not Contact"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Delete Do Not Contact"
					]
				}
			}
		},
		{
			"displayName": "GET /contacts/dncs/{number}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Do Not Contact"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"required": true,
			"description": "Number associated with Do Not Contact (DNC) entry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Do Not Contact"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Do Not Contact"
					]
				}
			}
		},
		{
			"displayName": "PUT /contacts/dncs/{number}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Do Not Contact"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"required": true,
			"description": "~",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Do Not Contact"
					]
				}
			}
		},
		{
			"displayName": "Call",
			"name": "call",
			"type": "boolean",
			"default": true,
			"description": "A number on Do-Not-Call list",
			"routing": {
				"send": {
					"property": "call",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Do Not Contact"
					]
				}
			}
		},
		{
			"displayName": "Campaign ID",
			"name": "campaignId",
			"type": "number",
			"default": 0,
			"description": "An Id of a campaign which was used to send a message to DNC number",
			"routing": {
				"send": {
					"property": "campaignId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Do Not Contact"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "number",
			"default": 0,
			"description": "A time when a given resource was created, formatted in unix time milliseconds (read only). Example: 1473781817000 for Sat, 05 Jan 1985 14:03:37 GMT",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Do Not Contact"
					]
				}
			}
		},
		{
			"displayName": "Inbound Call",
			"name": "inboundCall",
			"type": "boolean",
			"default": true,
			"description": "~",
			"routing": {
				"send": {
					"property": "inboundCall",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Do Not Contact"
					]
				}
			}
		},
		{
			"displayName": "Inbound Text",
			"name": "inboundText",
			"type": "boolean",
			"default": true,
			"description": "~",
			"routing": {
				"send": {
					"property": "inboundText",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Do Not Contact"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"type": "string",
			"default": "",
			"description": "A single DNC number in E.164 format (11-digit). Example: 12132000384",
			"routing": {
				"send": {
					"property": "number",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Do Not Contact"
					]
				}
			}
		},
		{
			"displayName": "Source",
			"name": "source",
			"type": "string",
			"default": "",
			"description": "The name of DNC source (can be the name of DNC list that user uploads to CallFire)",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Do Not Contact"
					]
				}
			}
		},
		{
			"displayName": "Text",
			"name": "text",
			"type": "boolean",
			"default": true,
			"description": "A number on Do-Not-Text list",
			"routing": {
				"send": {
					"property": "text",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Do Not Contact"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Do Not Contact"
					]
				}
			}
		},
		{
			"displayName": "GET /contacts/lists",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Contact Lists"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "Limit fields received in response. E.g. fields: id, name or fields items (id, name), see more at [partial response](https://developers.callfire.com/docs.html#partial-response) page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Contact Lists"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "To set the maximum number of records to return in a paged list response. The default is 100",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Contact Lists"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "Offset to the start of a given page. The default is 0. Check [pagination](https://developers.callfire.com/docs.html#pagination) page for more information about pagination in CallFire API.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Contact Lists"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "A name or a partial name of a contact list",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Contact Lists"
					]
				}
			}
		},
		{
			"displayName": "Exact Match",
			"name": "exactMatch",
			"description": "~",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "exactMatch",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Contact Lists"
					]
				}
			}
		},
		{
			"displayName": "Contact Count",
			"name": "contactCount",
			"description": "~",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "contactCount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Contact Lists"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "~",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Contact Lists"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Find Contact Lists"
					]
				}
			}
		},
		{
			"displayName": "POST /contacts/lists",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Create Contact List"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "Limit fields received in response. E.g. fields: id, name or fields items (id, name), see more at [partial response](https://developers.callfire.com/docs.html#partial-response) page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Create Contact List"
					]
				}
			}
		},
		{
			"displayName": "Contact Ids",
			"name": "contactIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of ids of existing contacts in CallFire system",
			"routing": {
				"send": {
					"property": "contactIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Create Contact List"
					]
				}
			}
		},
		{
			"displayName": "Contact Numbers",
			"name": "contactNumbers",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "List of numbers in E.164 format (11-digit). Example: 12132000384",
			"routing": {
				"send": {
					"property": "contactNumbers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Create Contact List"
					]
				}
			}
		},
		{
			"displayName": "Contact Numbers Field",
			"name": "contactNumbersField",
			"type": "string",
			"default": "",
			"description": "A type of a phone number (homePhone, workPhone, mobilePhone). This parameter is used with contactNumbers and specifies which types of phone numbers are included to a contact list",
			"routing": {
				"send": {
					"property": "contactNumbersField",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Create Contact List"
					]
				}
			}
		},
		{
			"displayName": "Contacts",
			"name": "contacts",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "A list of new contact objects to be added",
			"routing": {
				"send": {
					"property": "contacts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Create Contact List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "A name of a contact list",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Create Contact List"
					]
				}
			}
		},
		{
			"displayName": "Use Custom Fields",
			"name": "useCustomFields",
			"type": "boolean",
			"default": true,
			"description": "A flag to indicate how to define property names for contacts. If true, uses the field and property names exactly as defined. If false will assign custom properties and fields to A, B, C, etc",
			"routing": {
				"send": {
					"property": "useCustomFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Create Contact List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Create Contact List"
					]
				}
			}
		},
		{
			"displayName": "POST /contacts/lists/upload",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Create Contact List From File"
					]
				}
			}
		},
		{
			"displayName": "POST /contacts/lists/upload<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Create Contact List From File"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Create Contact List From File"
					]
				}
			}
		},
		{
			"displayName": "DELETE /contacts/lists/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Delete Contact List"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of the contact list to be deleted",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Delete Contact List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Delete Contact List"
					]
				}
			}
		},
		{
			"displayName": "GET /contacts/lists/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Contact List"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a contact list to return",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Contact List"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "Limit fields received in response. E.g. fields: id, name or fields items (id, name), see more at [partial response](https://developers.callfire.com/docs.html#partial-response) page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Contact List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Contact List"
					]
				}
			}
		},
		{
			"displayName": "PUT /contacts/lists/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact List"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of contact list to update",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "A name of a contact list",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact List"
					]
				}
			}
		},
		{
			"displayName": "DELETE /contacts/lists/{id}/items",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Remove Contact List Items"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "A id of a contact list",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Remove Contact List Items"
					]
				}
			}
		},
		{
			"displayName": "Contact ID",
			"name": "contactId",
			"description": "An id of a contact entity in the CallFire system",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "contactId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Remove Contact List Items"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Remove Contact List Items"
					]
				}
			}
		},
		{
			"displayName": "GET /contacts/lists/{id}/items",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Contact List Items"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a contact list",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Contact List Items"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "Limit fields received in response. E.g. fields: id, name or fields items (id, name), see more at [partial response](https://developers.callfire.com/docs.html#partial-response) page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Contact List Items"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "To set the maximum number of records to return in a paged list response. The default is 100",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Contact List Items"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "Offset to the start of a given page. The default is 0. Check [pagination](https://developers.callfire.com/docs.html#pagination) page for more information about pagination in CallFire API.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Contact List Items"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Contact List Items"
					]
				}
			}
		},
		{
			"displayName": "POST /contacts/lists/{id}/items",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Add Contact List Items"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a contact list",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Add Contact List Items"
					]
				}
			}
		},
		{
			"displayName": "Contact Ids",
			"name": "contactIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of ids of existing contacts in CallFire system",
			"routing": {
				"send": {
					"property": "contactIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Add Contact List Items"
					]
				}
			}
		},
		{
			"displayName": "Contact Numbers",
			"name": "contactNumbers",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A phone number in E.164 format (11-digit). Examples: 12132000384",
			"routing": {
				"send": {
					"property": "contactNumbers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Add Contact List Items"
					]
				}
			}
		},
		{
			"displayName": "Contact Numbers Field",
			"name": "contactNumbersField",
			"type": "string",
			"default": "",
			"description": "A type of phone number (homePhone, workPhone, mobilePhone). This parameter works together with contactNumbers and specifies which types of numbers are included to a list",
			"routing": {
				"send": {
					"property": "contactNumbersField",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Add Contact List Items"
					]
				}
			}
		},
		{
			"displayName": "Contacts",
			"name": "contacts",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "A list of new contact objects which need to be added",
			"routing": {
				"send": {
					"property": "contacts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Add Contact List Items"
					]
				}
			}
		},
		{
			"displayName": "Use Custom Fields",
			"name": "useCustomFields",
			"type": "boolean",
			"default": true,
			"description": "A flag to indicate how to define property names for contacts. If true, uses the field and property names exactly as defined. If false will assign custom properties and fields to A, B, C, etc",
			"routing": {
				"send": {
					"property": "useCustomFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Add Contact List Items"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Add Contact List Items"
					]
				}
			}
		},
		{
			"displayName": "DELETE /contacts/lists/{id}/items/{contactId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Remove Contact List Item"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a contact list",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Remove Contact List Item"
					]
				}
			}
		},
		{
			"displayName": "Contact ID",
			"name": "contactId",
			"required": true,
			"description": "An id of a contact",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Remove Contact List Item"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Remove Contact List Item"
					]
				}
			}
		},
		{
			"displayName": "DELETE /contacts/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Delete Contact"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An Id of a contact",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Delete Contact"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Delete Contact"
					]
				}
			}
		},
		{
			"displayName": "GET /contacts/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Contact"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a contact",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Contact"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "Limit fields received in response. E.g. fields: id, name or fields items (id, name), see more at [partial response](https://developers.callfire.com/docs.html#partial-response) page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Contact"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Contact"
					]
				}
			}
		},
		{
			"displayName": "PUT /contacts/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a contact",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "Deleted",
			"name": "deleted",
			"type": "boolean",
			"default": true,
			"description": "A deleted contact, deleted contacts are hidden from search results",
			"routing": {
				"send": {
					"property": "deleted",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "External ID",
			"name": "externalId",
			"type": "string",
			"default": "",
			"description": "An external id of a contact for syncing with external sources",
			"routing": {
				"send": {
					"property": "externalId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "External System",
			"name": "externalSystem",
			"type": "string",
			"default": "",
			"description": "External system that external id refers to",
			"routing": {
				"send": {
					"property": "externalSystem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "Extra Phone 1",
			"name": "extraPhone1",
			"type": "string",
			"default": "",
			"description": "Phone number in E.164 format (11-digit). Example: 12132000384",
			"routing": {
				"send": {
					"property": "extraPhone1",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "Extra Phone 2",
			"name": "extraPhone2",
			"type": "string",
			"default": "",
			"description": "Phone number in E.164 format (11-digit). Example: 12132000384",
			"routing": {
				"send": {
					"property": "extraPhone2",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "Extra Phone 3",
			"name": "extraPhone3",
			"type": "string",
			"default": "",
			"description": "Phone number in E.164 format (11-digit). Example: 12132000384",
			"routing": {
				"send": {
					"property": "extraPhone3",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "firstName",
			"type": "string",
			"default": "",
			"description": "A first name of a contact",
			"routing": {
				"send": {
					"property": "firstName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "Home Phone",
			"name": "homePhone",
			"type": "string",
			"default": "",
			"description": "Phone number in E.164 format (11-digit). Example: 12132000384",
			"routing": {
				"send": {
					"property": "homePhone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"description": "An id of a contact",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "lastName",
			"type": "string",
			"default": "",
			"description": "A last name of a contact",
			"routing": {
				"send": {
					"property": "lastName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "Mobile Phone",
			"name": "mobilePhone",
			"type": "string",
			"default": "",
			"description": "Phone number in E.164 format (11-digit). Example: 12132000384",
			"routing": {
				"send": {
					"property": "mobilePhone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "Properties",
			"name": "properties",
			"type": "json",
			"default": "{}",
			"description": "Map of user-defined string properties for contact",
			"routing": {
				"send": {
					"property": "properties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "Work Phone",
			"name": "workPhone",
			"type": "string",
			"default": "",
			"description": "Phone number in E.164 format (11-digit). Example: 12132000384",
			"routing": {
				"send": {
					"property": "workPhone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "Zipcode",
			"name": "zipcode",
			"type": "string",
			"default": "",
			"description": "A Zip code of a contact",
			"routing": {
				"send": {
					"property": "zipcode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "GET /contacts/{id}/history",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Contact History"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An Id of a contact",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Contact History"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "To set the maximum number of records to return in a paged list response. The default is 100",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Contact History"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "Offset to the start of a given page. The default is 0. Check [pagination](https://developers.callfire.com/docs.html#pagination) page for more information about pagination in CallFire API.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Contact History"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "Limit fields received in response. E.g. fields: id, name or fields items (id, name), see more at [partial response](https://developers.callfire.com/docs.html#partial-response) page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Contact History"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Get Contact History"
					]
				}
			}
		},
];
