import { ResourcesHome, ResourceSection } from './pages/resources/ResourceHubs';
import { ArticlePage } from './pages/resources/ArticlePage';
import { AboutEcomDive } from './pages/resources/AboutEcomDive';
import { SolutionsCustomerExperience } from './pages/solution/SolutionsCustomerExperience';
import { SolutionsCommerceOperations } from './pages/solution/SolutionsCommerceOperations';
import { SolutionsAutomationIntegration } from './pages/solution/SolutionsAutomationIntegration';
import { SolutionsBusinessIntelligence } from './pages/solution/SolutionsBusinessIntelligence';
import { SolutionsGrowthInfrastructure } from './pages/solution/SolutionsGrowthInfrastructure';
import { Social } from './pages/social/Social';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';
import { pages } from './data/pages';
import { Layout } from './components/Layout';
import { Home } from './pages/home/Home';
import { ServiceList } from './pages/service/ServiceList';
import { ServicePage } from './pages/service/ServicePage';
import { SolutionList } from './pages/solution/SolutionList';
import { TemplateList } from './pages/template/TemplateList';
import { TemplatePage } from './pages/template/TemplatePage';
import { Catalogue } from './pages/storefront/Catalogue';
import { Detail } from './pages/storefront/StorefrontDetail';
import { Enquiry } from './pages/contact/Contact';
import { Compare } from './pages/compare/Compare';
import { Info } from './pages/info/Info';
import { NotFound } from './pages/info/NotFound';
import { Management } from './pages/platform/StoreManagement';
import { Pricing } from './pages/pricing/Pricing';
import { CustomerStories } from './pages/reviews/CustomerStories';

createRoot(document.getElementById('root')).render(<BrowserRouter><Layout><Routes>
<Route path="/" element={<Home />}/>
<Route path="/templates" element={<TemplateList/>}/>
<Route path="/templates/:slug" element={<TemplatePage/>}/>
<Route path="/store-management" element={<Management/>}/>
<Route path="/customer-stories" element={<CustomerStories/>}/>
<Route path="/solutions" element={<SolutionList/>}/>
<Route path="/solutions/customer-experience" element={<SolutionsCustomerExperience/>}/>
<Route path="/solutions/commerce-operations" element={<SolutionsCommerceOperations/>}/>
<Route path="/solutions/automation-integration" element={<SolutionsAutomationIntegration/>}/>
<Route path="/solutions/business-intelligence" element={<SolutionsBusinessIntelligence/>}/>
<Route path="/solutions/growth-infrastructure" element={<SolutionsGrowthInfrastructure/>}/>
<Route path="/social" element={<Social/>}/><Route path="/services" element={<ServiceList />}/>
<Route path="/services/:slug" element={<ServicePage/>}/>
<Route path="/blog" element={<Navigate replace to="/resources/blog"/>}/><Route path="/resources" element={<ResourcesHome/>}/><Route path="/resources/about-ecomdive" element={<AboutEcomDive/>}/><Route path="/resources/:section" element={<ResourceSection/>}/><Route path="/resources/:section/:slug" element={<ArticlePage/>}/>
<Route path="/pricing" element={<Pricing />}/>
<Route path="/storefronts" element={<Catalogue />}/>
<Route path="/storefronts/:slug" element={<Detail />}/>
<Route path="/compare" element={<Compare />}/>
<Route path="/start-project" element={<Enquiry />}/>
<Route path="/contact" element={<Enquiry />}/>{Object.keys(pages).filter(id => id !== 'solutions').map(id => 
<Route key={id} path={`/${id}`} element={<Info key={id} id={id}/>}/>)}
<Route path="*" element={<NotFound />}/></Routes></Layout></BrowserRouter>);
