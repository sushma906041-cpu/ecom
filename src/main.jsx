import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import { Layout } from './ui';
import { Home } from './home';
import { SolutionList, SolutionPage } from './solution';
import * as V from './views';
import { pages } from './data/pages';
createRoot(document.getElementById('root')).render(<BrowserRouter><Layout><Routes><Route path="/" element={<Home />}/><Route path="/solutions" element={<SolutionList/>}/><Route path="/solutions/:slug" element={<SolutionPage/>}/><Route path="/services" element={<V.ServiceList />}/><Route path="/services/:slug" element={<V.ServicePage />}/><Route path="/pricing" element={<V.Pricing />}/><Route path="/storefronts" element={<V.Catalogue />}/><Route path="/storefronts/:slug" element={<V.Detail />}/><Route path="/compare" element={<V.Compare />}/><Route path="/start-project" element={<V.Enquiry />}/><Route path="/contact" element={<V.Enquiry />}/>{Object.keys(pages).filter(id => id !== 'solutions').map(id => <Route key={id} path={`/${id}`} element={<V.Info key={id} id={id}/>}/>)}<Route path="*" element={<V.NotFound />}/></Routes></Layout></BrowserRouter>);
