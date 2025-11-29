import React from "react";
import Sidebar from "./Sidebar";

const AppLayout = ({
    children,
    user,
    currentPhase,
    onPhaseChange,
    onLogout,
    showSidebar = true,
}) => {
    if (!showSidebar) {
        return (
            <div
                className="min-h-screen"
                style={{ backgroundColor: "#F5F1EB" }}
            >
                {children}
            </div>
        );
    }

    return (
        <div
            className="min-h-screen flex"
            style={{ backgroundColor: "#F5F1EB" }}
        >
            <Sidebar
                user={user}
                currentPhase={currentPhase}
                onPhaseChange={onPhaseChange}
                onLogout={onLogout}
            />
            <div className="flex-1 overflow-hidden">
                <main className="h-screen overflow-y-auto">{children}</main>
            </div>
        </div>
    );
};

export default AppLayout;
