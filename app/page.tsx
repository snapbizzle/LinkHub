import { fetchConfig } from "@/utils/fetchConfig";

interface Link {
  title: string;
  url: string;
  icon?: string;
  bgColor?: string;
  textColor?: string;
}

interface Config {
  title: string;
  logo: string;
  backgroundImage: string;
  backgroundColor: string;
  textColor: string;
  buttonColor: string;
  links: Link[];
}

export default async function Home() {
  const config: Config = await fetchConfig();

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        backgroundImage: config.backgroundImage ? `url(${config.backgroundImage})` : undefined,
        backgroundColor: config.backgroundColor || "#f0f0f0",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="text-center p-8 rounded-lg" style={{ color: config.textColor || "#000" }}>
        {config.logo && (
          <img src={config.logo} alt="Logo" className="w-24 h-24 rounded-full mx-auto mb-4" />
        )}
        <h1 className="text-3xl font-bold mb-6">{config.title || "My Links"}</h1>
        <div className="space-y-4">
          {config.links.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-6 py-3 rounded-lg transition-transform hover:scale-105"
              style={{
                backgroundColor: link.bgColor || config.buttonColor || "#007bff",
                color: link.textColor || "#fff",
              }}
            >
              {link.icon && <span className="mr-2">{link.icon}</span>}
              {link.title}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
