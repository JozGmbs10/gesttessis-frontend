import React from "react";

interface TabsTesisIdeasProps {
    activeTab: "tesis" | "ideas";
    setActiveTab: (tab: "tesis" | "ideas") => void;
}

const TabsTesisIdeas: React.FC<TabsTesisIdeasProps> = ({ activeTab, setActiveTab }) => {
    return (
        <div className="flex justify-center gap-4">
            <button
                className={`my-tab tab-lifted w-full md:w-32 ${activeTab === "tesis" ? "my-tab-active" : ""}`}
                onClick={() => setActiveTab("tesis")}
            >
                Tesis
            </button>
            <button
                className={`my-tab tab-lifted w-full md:w-32 ${activeTab === "ideas" ? "my-tab-active" : ""}`}
                onClick={() => setActiveTab("ideas")}
            >
                Ideas
            </button>
        </div>
    );
};

export default TabsTesisIdeas;
