const s=(slug,title,text,delivers)=>({slug,title,text,delivers});
// each deliverable: [label, service slug]
export const solutions=[
s('customer-experience','Customer experience','Make it easy to find, trust and buy.',[['Custom storefront','custom-storefronts'],['Store and checkout','ecommerce-development'],['AI customer assistance','ai-customer-assistance'],['Mobile app','mobile-app-development']]),
s('commerce-operations','Commerce operations','Keep products, stock and orders in one workflow.',[['Inventory management','inventory-management'],['Order management','order-management'],['Ongoing store management','ecommerce-management']]),
s('automation-integration','Automation and integration','Stop copying data between systems by hand.',[['Workflow automation','workflow-automation'],['API integration','api-integration'],['Payment integration','payment-integration']]),
s('business-intelligence','Business intelligence','See what sells and what needs attention.',[['Sales and product dashboards','business-analytics'],['Custom backend reporting','backend-development']]),
s('growth-infrastructure','Growth and infrastructure','Move, maintain and prepare for more traffic.',[['Migration','ecommerce-migration'],['Maintenance','ecommerce-maintenance'],['Scalable architecture','scalable-ecommerce-development']])];
