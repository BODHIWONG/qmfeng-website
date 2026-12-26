# Consultation production acceptance

Do not merge until the preview build passes and a labelled test confirms the existing storage destination. Do not put real customer information or credentials in GitHub or GA4.

1. Confirm v0-ui is the project serving www.qmfeng.com; inspect Production environment variable names and scopes. Zoho preview-only variables do not establish production CRM access. Verify the configured module and field mapping with the CRM owner before enabling Production.
2. Verify RESEND_API_KEY and verified sender (CONTACT_EMAIL_FROM or COURSE_EMAIL_FROM), using the existing Resend account. Recipient is info@qmfeng.com.
3. Submit one labelled synthetic enquiry using a company-controlled telephone number in Preview. Check the QML reference in actual CRM or webhook destination and compare with the notification email. Resend acceptance is not inbox delivery; confirm delivery status and actual inbox receipt.
4. Verify HTTP error, explicit webhook failure and timeout do not create a success page or generate_lead. Verify missing email config or rejection logs a reference without customer data; stored enquiries remain successful and require operator follow-up. No durable automatic notification retry is implemented yet.
5. Legacy webhook HTTP 2xx is not proof of storage. Confirm durable storage and implement acknowledgement {stored:true, reference:<original reference>} at receiver, then enable CONTACT_REQUIRE_STORAGE_ACK=true in preview before production. Existing GET webhook is retained for compatibility; plan migration to authenticated POST to avoid personal data in URLs.
6. Verify repeat submissions and both languages; current in-memory idempotency is not cross-instance durable. Verify one generate_lead per successful test submission; exclude labelled test records from business reporting.
7. After production deploy, repeat a labelled test and verify CRM record, Resend delivery, actual inbox, and GA4. Check historical enquiries in the destination rather than assuming they were lost.
