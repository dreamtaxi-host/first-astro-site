// Management plans and fee definitions used on /fees-sfr/ and /fee-multifamily/.
// Update prices here and both pages change.

export type Plan = {
  name: string;
  minimum: string;
  headline: { value: string; label: string };
  includes: string[]; // core pricing lines
  whenApplicable: string[]; // fees only charged when they apply
  services?: string[]; // shown per-plan when plans differ
};

export const sfrServices = [
  'Leasing',
  'TAR and TAA lease preparation',
  'Comprehensive tenant screening',
  'Pet screening (coming soon)',
  'Marketing and advertising',
  'MLS marketing and participation',
  'Preferred maintenance pricing',
  'Self-scheduling and self-showing options',
  'Monthly accounting',
  'Online tenant and owner portal',
  'Market analysis',
  'Portfolio analysis',
  'ACH owner distributions',
  'Detailed accounting',
  'Custom reporting',
  '1099 reporting and end-of-year statements',
  'Quarterly inspections',
  'Move-in and move-out video inspections',
];

export const sfrPlans: (Plan & { summary: string[] })[] = [
  {
    name: 'Full Service',
    minimum: '$100 monthly management fee · $500 leasing fee',
    headline: { value: '10%', label: 'Monthly management fee' },
    includes: ['Leasing fee: 50% of one month’s rent', 'Leasing fee waiver eligible'],
    whenApplicable: ['10% service fee', 'Late fee split 50/50', 'Tenant renewal – $100', 'Lease onboarding – $200 per lease', 'Quarterly inspections – $35–$65 per inspection'],
    summary: [
      'Our full-service management option represents the complete, worry-free experience most owners envision when they think of professional property management.',
      'Coldwell Banker Residential Property Management will market and show your property to qualified prospects, process applications, verify tenant qualifications, and execute leases on your behalf. Once leased, we handle all day-to-day operations—including rent collection, maintenance coordination, vendor payments, monthly owner statements, 1099 reporting for owners and vendors, and ongoing communication with tenants and service providers.',
      'Beyond daily management, we also assist with portfolio growth. Our team can analyze potential acquisitions, accompany you on property showings, estimate rental value, and recommend repairs or upgrades to improve return on investment.',
      'This option is ideal for out-of-town owners or investors with multiple properties who prefer to focus on expanding their portfolio rather than managing daily details.',
    ],
  },
  {
    name: 'Midterm Rental',
    minimum: '$100 monthly management fee · per-lease fee',
    headline: { value: '15%', label: 'Monthly management fee' },
    includes: ['No leasing fee', '$250 admin fee per booking'],
    whenApplicable: ['10% service fee', 'Late fee split 50/50', 'Quarterly inspections – $35–$50 per inspection'],
    summary: [
      'Mid-term rentals, minimum of 30 days, offer the perfect balance between short-term flexibility and long-term stability. They are ideal for traveling professionals, relocating families, medical staff, graduate students, and insurance clients who need comfortable, furnished housing for extended stays.',
      'For property owners, mid-term rentals offer steady income, fewer turnovers, and lower wear and tear compared to short-term rentals, without the commitment of a year-long lease. It is an effective way to stay competitive in a crowded market while maintaining consistently occupied properties.',
      'Coldwell Banker Residential Property Management handles marketing, leasing, tenant screening, and maintenance to make mid-term management simple and profitable. Your property will be advertised across major platforms, including MLS, Furnished Finder, Zillow, Apartments.com, and our professional website, to reach quality tenants quickly.',
      'Contact us to discuss whether a mid-term or long-term strategy is right for your property.',
    ],
  },
  {
    name: 'Leasing Only',
    minimum: '$500 minimum leasing fee',
    headline: { value: '100%', label: 'Of one month’s rent' },
    includes: ['Leasing fee: 100% of one month’s rent'],
    whenApplicable: ['10% service fee', 'Tenant renewal – $250'],
    summary: [
      'Our Leasing Only Option is exactly what it sounds like. The owner assumes responsibility for the property once it has been leased.',
      'Coldwell Banker Residential Property Management will market the property, show it to prospective tenants, and qualify applicants. Leases are then sent to the owner for review and execution. We will collect the security deposit, first month’s rent, and any prorated rent, then deduct the leasing fee and any owner-approved expenses before disbursing funds to the owner on the next scheduled disbursement date.',
      'This option is ideal for experienced owners who are comfortable managing rent collection and the daily operations of their property. It’s also well-suited for those who plan to move back into their home within two years and want professional leasing support in the meantime.',
    ],
  },
  {
    name: 'Management Only',
    minimum: '$100 monthly management fee · per-lease fee',
    headline: { value: '10%', label: 'Monthly management fee' },
    includes: ['No leasing fee'],
    whenApplicable: ['10% service fee', 'Late fee split 50/50', 'Tenant renewal – $100', 'Lease onboarding – $200 per lease', 'Quarterly inspections – $35–$65 per inspection'],
    summary: [
      'The Management Only Option gives owners complete control over the marketing and tenant approval process while ensuring compliance with Fair Housing guidelines.',
      'Once a tenant is approved, Coldwell Banker Residential Property Management will generate and execute the lease and assume all day-to-day management responsibilities. This includes rent collection, coordinating repairs with tenants and vendors, paying vendors on behalf of the owner, and providing monthly owner statements and 1099 reporting for both owners and vendors.',
      'This option is especially popular with parents who purchase investment properties for their children while attending college and lease additional rooms for rental income. It allows owners to select roommates they are comfortable with, while leaving the management, rent collection, and maintenance to us. Leases are often structured on a per-room basis and may include all bills paid to simplify living arrangements. We can customize the lease to fit your preferences.',
      'In addition, we provide investment guidance by analyzing future purchases to ensure they align with your portfolio. We often accompany owners on showings to offer insight on rent potential and to recommend repairs or improvements that can maximize profitability.',
    ],
  },
];

export const portfolioPricing =
  'For owners that own multiple properties, we can offer fee structures that add to your bottom dollar and allow for growth in your portfolio. Monthly management fees are determined by gross rents scheduled to be collected and the average rent per unit. Gross rent minimums start at $7,500 per month, and average rents must exceed $850 per month. Call our office to discuss your portfolio pricing.';

const mfServicesOnsite = [
  'Comprehensive tenant screening',
  'Pet screening (coming soon)',
  'Resident benefits package',
  'Credit building for tenants (coming soon)',
  'Self-scheduling and self-showing options',
  'Online tenant and owner portal',
  'Preferred maintenance pricing',
  'Dedicated bank accounts',
  'Monthly accounting',
  'Budgeting',
  'Human resources',
  'Training and staff development',
  'ACH owner distributions',
  'Detailed accounting',
  'Custom reporting',
  '1099 reporting and end-of-year statements',
  'Quarterly inspections',
  'Move-out video inspections',
];

export const mfPlans: (Plan & { summary: string[] })[] = [
  {
    name: 'Corporate Managed',
    minimum: '$500 minimum leasing fee',
    headline: { value: '6–9%', label: 'Monthly management fee' },
    includes: ['Leasing fee: 50% of one month’s rent', 'Lubbock Apartment Association membership', 'Bluemoon subscription'],
    whenApplicable: ['10% service fee', 'Late fee split 50/50', 'Tenant renewal – $100', 'Lease onboarding – $150 per unit', 'Quarterly inspections – $35–$65 per inspection'],
    services: [
      'Leasing',
      'TAA lease preparation',
      'Comprehensive tenant screening',
      'Pet screening (coming soon)',
      'Resident benefits package',
      'Credit building for tenants (coming soon)',
      'Marketing and advertising',
      'Preferred maintenance pricing',
      'Self-scheduling and self-showing options',
      'Monthly accounting',
      'Online tenant and owner portal',
      'Market analysis',
      'ACH owner distributions',
      'Detailed accounting',
      'Custom reporting',
      '1099 reporting and end-of-year statements',
      'Quarterly inspections',
      'Move-out video inspections',
    ],
    summary: [
      'With this option, the apartment community is managed by our corporate office. The community will be put in the corporate portfolio and managed and leased by our team. This option is best suited for multifamily properties that do not require an onsite manager. This decision is made between the owner and Coldwell Banker. Many factors are considered when deciding what management options are appropriate for the property. Typically this option is for apartment communities that are less than 40 units. However, depending on the layout of the apartment complex type, there is no limit on the number of units that can be managed from the corporate office.',
      'Fee structures are determined by gross rent, average rent per unit, and condition of the property.',
      'Coldwell Banker Residential Property Management will market the property and show the property to prospective tenants. Once tenants apply, we will qualify tenants and execute leases on the owner’s behalf. We then handle the day-to-day operations of your rental. We will collect rent, schedule repairs with tenants and vendors, pay vendors on behalf of the owner, send monthly owner statements, 1099 reporting for owners and vendors, and day-to-day details.',
      'In addition to the above services, we will analyze future purchases to see how they will fit into your existing portfolio. We often will go with the owner on showings to give an idea of future rent potential and make recommendations on what repairs or improvements are needed to maximize profitability.',
    ],
  },
  {
    name: 'Onsite Management',
    minimum: 'Requires onsite personnel',
    headline: { value: '5%', label: 'Monthly management fee' },
    includes: ['Onsite personnel salary', 'Lubbock Apartment Association membership', 'Bluemoon subscription', 'Lease onboarding – $150 per unit'],
    whenApplicable: [],
    services: mfServicesOnsite,
    summary: [
      'This option is best served for those communities that offer special amenities and onsite laundry facilities or are designed and built in a way that requires more of a presence from a manager. Typically these apartments will have more than 40 units.',
      'The onsite staff are employees of the owner but are managed by us. We will provide accounting software, communication software, oversight of all marketing and leasing standards and practices, budgeting, and operations. We will also handle human resources, and facilitate debt service payments, taxes, insurance, and payroll for your employees on-site.',
    ],
  },
  {
    name: 'Shared Onsite Management',
    minimum: 'Requires shared onsite personnel',
    headline: { value: '6%', label: 'Monthly management fee' },
    includes: ['Onsite personnel salary', 'Lubbock Apartment Association membership', 'Bluemoon subscription', 'Lease onboarding – $150 per unit'],
    whenApplicable: [],
    services: mfServicesOnsite,
    summary: [
      'This option is best served for those communities where it is possible to have an apartment manager and or maintenance staff service multiple properties. Personnel expenses are shared between different apartment communities and even different owners. This offers the benefit of still having a manager presence but doing it cost-effectively.',
      'The onsite staff are employees of the owner but are managed by us. We will provide accounting software, communication software, oversight of all marketing and leasing standards and practices, budgeting, and operations. We will also handle human resources, and facilitate debt service payments, taxes, insurance, and payroll for your employees on-site.',
    ],
  },
];

export const feeBreakdownNote = 'Management fees and leasing fees are not charged when a property is vacant or if rent has not been collected.';

export const feeBreakdown: { term: string; text: string }[] = [
  { term: 'Leasing Fee (Management Option and Leasing Only)', text: 'A leasing fee is earned when a new tenant has signed a new lease. The fee is charged and paid when the tenant takes possession of the property. Leasing fee amounts will depend on which option an owner is under. The minimum leasing fee is $500.' },
  { term: 'Leasing Fee Waiver', text: 'Our fee waiver is for new construction homes that have never had an occupant. We will waive the leasing fee for the first tenancy. This will require a 10% management fee and a 2-year management agreement signed. This leasing fee waiver can be used with portfolio pricing packages. The management agreement of 10% will only be changed on the property that is getting the leasing fee waiver.' },
  { term: 'Monthly Management Fee (Management Option)', text: 'The standard monthly management fee is 10% of the collected rent. There is a minimum of $100 per property. No fees are paid when the property is vacant or if rent has not been collected. This fee will also apply to new properties for any back rents collected on behalf of the owner that were not collected by the previous management company or if the owner self-managed the property. There is portfolio pricing for those owners who qualify.' },
  { term: 'Renewal Fee (Management Option and Leasing Only)', text: 'The Renewal Fee is charged with the renewal of a new lease with an existing tenant on the property they are currently occupying. The preferred renewal period is 12 months, but may be less if there is an advantage to the owner in getting the property on a better leasing cycle. Management options: $100 renewal. Leasing Only: $250 renewal.' },
  { term: 'Lease Onboarding (Management Option)', text: 'If we take over a property that is currently occupied, there will be a Lease Onboarding Fee of $200.00 per lease that is in place. We will send out the necessary documentation to tenants. We will enter their existing leases into our system and work with them on the transition. This fee also applies to future purchases an owner may make and then choose us to manage for them under the management agreement we have in place. If the property is vacant when we take over management, a Lease Onboarding Fee will not be assessed.' },
  { term: 'Utility Bill-Back Service Fee (Management Option)', text: '10% of the utility bill or any other monthly service invoice if the respective services are being charged back to the tenant(s) to pay. No fee will be paid if the Broker does not have to bill back to the tenant for payment. The service fees are earned at the time the utility payment is made. This is not applicable for most single-family properties but for those that own properties where there is only one service meter and the owner wants to recover utility expenses. This Utility Bill-Back is passed to the tenant and is recoverable.' },
  { term: 'Service Charge Fee (Management Option and Leasing Only Option)', text: 'Each time Broker arranges for the Property to be repaired, maintained, redecorated, or altered as permitted by this agreement, the Owner will pay Broker a service fee of 10%. The service fees are earned when the repair, maintenance, redecoration, or alteration is made and are payable once the repair or alteration has been made. Typical repairs on single-family homes will average $500 per year. In a Leasing Only Agreement, the owner shall have the right to make their own repairs, use their own vendors, and coordinate their own repairs.' },
  { term: 'Late Fee Split (Management Option)', text: 'Late fees collected from the tenant are split with the owner 50/50. Late fees are paid first, and the remaining funds are applied to delinquent rent.' },
  { term: 'Quarterly Inspections', text: 'Quarterly inspections are not a fee but an actual expense to the owner. We help offset the owner’s cost so quarterly inspections can be performed. The cost will vary and depend on the number of AC filters the home has.' },
  { term: 'Home Assist Fee', text: 'The home assist fee is a fee that is charged and collected from the tenant.' },
];
