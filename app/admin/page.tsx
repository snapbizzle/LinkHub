"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Save, Trash2 } from "lucide-react";

interface Link {
  title: string;
  url: string;
  icon: string;
  bgColor: string;
  textColor: string;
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

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [config, setConfig] = useState<Config>({
    title: "My Links",
    logo: "",
    backgroundImage: "",
    backgroundColor: "#f0f0f0",
    textColor: "#000000",
    buttonColor: "#007bff",
    links: [],
  });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const authCookie = document.cookie.split("; ").find((row) => row.startsWith("auth="));
    const isAuth = authCookie?.split("=")[1] === "true";
    
    fetch("/api/config")
      .then((res) => res.json())
      .then((data) => {
        setConfig(data);
        setIsAuthenticated(isAuth);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load config:", err);
        setIsAuthenticated(isAuth);
        setLoading(false);
      });
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "adminpass") {
      document.cookie = "auth=true; path=/";
      setIsAuthenticated(true);
    } else {
      alert("Wrong password");
    }
  };

  const handleSave = () => {
    fetch("/api/config", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Password": "adminpass" },
      body: JSON.stringify(config),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to save");
        }
        alert("Saved!");
        router.refresh();
      })
      .catch((err) => {
        console.error("Save failed:", err);
        alert("Failed to save changes. Please try again.");
      });
  };

  const addLink = () => {
    setConfig({
      ...config,
      links: [...config.links, { title: "", url: "", icon: "", bgColor: "", textColor: "" }],
    });
  };

  const updateLink = (idx: number, field: keyof Link, value: string) => {
    const newLinks = [...config.links];
    newLinks[idx][field] = value;
    setConfig({ ...config, links: newLinks });
  };

  const removeLink = (idx: number) => {
    const newLinks = config.links.filter((_, i) => i !== idx);
    setConfig({ ...config, links: newLinks });
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <form onSubmit={handleLogin} className="bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold mb-4">Admin Login</h1>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin Password"
            className="border p-2 rounded w-full mb-4"
          />
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded w-full hover:bg-blue-600">
            Login
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
        
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Site Title</label>
          <input
            type="text"
            value={config.title}
            onChange={(e) => setConfig({ ...config, title: e.target.value })}
            className="text-2xl font-bold border p-2 w-full rounded"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Logo URL</label>
          <input
            type="text"
            value={config.logo}
            placeholder="Logo URL"
            onChange={(e) => setConfig({ ...config, logo: e.target.value })}
            className="border p-2 w-full rounded"
          />
          {config.logo && <img src={config.logo} alt="Logo preview" className="w-16 h-16 mt-2 rounded-full" />}
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-4">Links</h2>
          <div className="space-y-4">
            {config.links.map((link, idx) => (
              <div key={idx} className="flex flex-wrap gap-2 items-center p-4 border rounded-lg bg-gray-50">
                <input
                  type="text"
                  placeholder="Title"
                  value={link.title}
                  onChange={(e) => updateLink(idx, "title", e.target.value)}
                  className="border p-2 flex-1 min-w-32 rounded"
                />
                <input
                  type="text"
                  placeholder="URL"
                  value={link.url}
                  onChange={(e) => updateLink(idx, "url", e.target.value)}
                  className="border p-2 flex-1 min-w-32 rounded"
                />
                <input
                  type="text"
                  placeholder="Icon/Emoji"
                  value={link.icon}
                  onChange={(e) => updateLink(idx, "icon", e.target.value)}
                  className="border p-2 w-24 rounded"
                />
                <div className="flex items-center gap-1">
                  <label className="text-xs">BG</label>
                  <input
                    type="color"
                    value={link.bgColor || "#007bff"}
                    onChange={(e) => updateLink(idx, "bgColor", e.target.value)}
                    className="w-10 h-10 rounded cursor-pointer"
                  />
                </div>
                <div className="flex items-center gap-1">
                  <label className="text-xs">Text</label>
                  <input
                    type="color"
                    value={link.textColor || "#ffffff"}
                    onChange={(e) => updateLink(idx, "textColor", e.target.value)}
                    className="w-10 h-10 rounded cursor-pointer"
                  />
                </div>
                <button onClick={() => removeLink(idx)} className="text-red-500 hover:text-red-700 p-2">
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>
          <button onClick={addLink} className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
            Add Link
          </button>
        </div>

        <div className="mb-6 p-4 border rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Appearance</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Background Image URL</label>
              <input
                type="text"
                value={config.backgroundImage}
                placeholder="Background Image URL"
                onChange={(e) => setConfig({ ...config, backgroundImage: e.target.value })}
                className="border p-2 w-full rounded"
              />
            </div>
            <div className="flex gap-4 flex-wrap">
              <div>
                <label className="block text-sm font-medium mb-2">Background Color</label>
                <input
                  type="color"
                  value={config.backgroundColor}
                  onChange={(e) => setConfig({ ...config, backgroundColor: e.target.value })}
                  className="w-16 h-10 rounded cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Text Color</label>
                <input
                  type="color"
                  value={config.textColor}
                  onChange={(e) => setConfig({ ...config, textColor: e.target.value })}
                  className="w-16 h-10 rounded cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Button Color</label>
                <input
                  type="color"
                  value={config.buttonColor}
                  onChange={(e) => setConfig({ ...config, buttonColor: e.target.value })}
                  className="w-16 h-10 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        <button onClick={handleSave} className="bg-blue-500 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-600">
          <Save size={20} /> Save Changes
        </button>
      </div>
    </div>
  );
}
