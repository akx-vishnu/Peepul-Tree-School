import { schoolData } from '../data/schoolData';

export default function Footer() {
    const { name, location, contact } = schoolData;
    return (
        <footer className="foot">
            <div className="wrap">
                <p className="foot-name">{name}</p>
                <p>{location}</p>
                <p className="row">
                    <a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                    <a href={contact.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
                    <a href="#home">Back to top</a>
                </p>
                <p className="small">© {new Date().getFullYear()} {name}. All rights reserved.</p>
            </div>
        </footer>
    );
}
