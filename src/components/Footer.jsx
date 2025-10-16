import { footerLinks } from "../constants/index.js";

const Footer = () => {
  return (
    <footer>
      <div className="info">
        <p>
          D’autres façons de faire vos achats&nbsp;: trouvez un Apple&nbsp;Store ou un revendeur agréé près de chez vous.
          Vous pouvez aussi appeler le 000800&nbsp;040&nbsp;1966.
        </p>
        <img src="/logo.svg" alt="Logo Apple" />
      </div>

      <hr />

      <div className="links">
        <p>Copyright © 2024 Apple&nbsp;Inc. Tous droits réservés.</p>

        <ul>
          {footerLinks.map(({ label, link }) => (
            <li key={label}>
              <a href={link}>{label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
