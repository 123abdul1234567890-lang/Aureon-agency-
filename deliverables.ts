/** Examples of documents that can be included in each agreed scope. */
export const deliverables: Record<string,{heading:string; description:string; items:[string,string][]}> = {
  'seo-services': {
    heading:'A search audit your team can put to work.',
    description:'The handover connects each finding to the page it affects and the person who can act on it.',
    items:[['URL inventory','Page, search intent and current index status.'],['Fix queue','Priority, example URL, proposed change and owner.'],['Reporting view','Relevant queries, landing pages and the agreed conversion event.']]
  },
  'social-media-management': {
    heading:'Inside a content handover.',
    description:'See how an audience question becomes a ready-to-review piece of content.',
    items:[['Audience question','What does the product look like in everyday use?'],['Shoot brief','Open with the product in use. Cut to the detail that answers the question.'],['Publishing pack','Final edit, placement-specific crop, caption and approval status.']]
  },
  'performance-marketing': {
    heading:'A decision behind every budget change.',
    description:'A test record keeps the original question, spend and outcome together. Reports distinguish the observation from the proposed next move.',
    items:[['Question','Which opening shot helps a qualified shopper reach the product page?'],['Controls','Agree the audience, objective, landing page and comparison window.'],['Decision','Review click quality alongside purchases and cost before scaling.']]
  },
  'web-development': {
    heading:'Walk through the site before launch.',
    description:'A working preview lets your team check a real journey using the copy and images your customers will see.',
    items:[['Content review','Check headings, product facts, image crops and contact information.'],['Journey review','Open the mobile menu, choose a service or product and complete the next action.'],['Release notes','Confirm the changes, deployment owner and editable content locations.']]
  },
  'shopify-app-development': {
    heading:'A store tool with a clear operating guide.',
    description:'Alongside the app, your store team receives the information needed to run a task and understand its outcome.',
    items:[['Trigger','Define the staff action or store event that starts the job.'],['Access map','List the store records the app needs to read or update.'],['Recovery notes','Explain how to spot a partial result, retry safely and review the record.']]
  },
  'crm-integration': {
    heading:'Know where every inquiry goes.',
    description:'We document the mapping between the form, the CRM contact and the next task so a sales operator can follow the record.',
    items:[['Incoming record','Which fields are required and how a returning lead is recognised.'],['Assignment','How an owner is selected and what happens if that person is unavailable.'],['Follow-up','Which task is created, when it is due and where failed updates appear.']]
  }
};
