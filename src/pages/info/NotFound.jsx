import { Page } from '../../components/Page';
import { Link } from 'react-router-dom';

export const NotFound = () => <Page title="Page not found"><Link className="btn mt-5" to="/">Go to home</Link></Page>;
