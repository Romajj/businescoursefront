"use client"
import React, { useState } from "react";
import ModuleItem from "./module-item";
import { UserModuleListItem } from "@/api/userCoursesApi/userCoursesModels";

interface ModuleListProps {
    modules: UserModuleListItem[] | [];
}

const ModuleList = (props: ModuleListProps) => {
    const { modules } = props;
    const [openModuleId, setOpenModuleId] = useState<string | null>(null);

    const handleToggle = (id: string) => {
        setOpenModuleId(openModuleId === id ? null : id);
    };

    return (
        <div className="modules">
            {modules.map((module, index) => (
                <ModuleItem
                    key={module.id}
                    id={module.id}
                    index={index + 1}
                    titleKey={module.titleKey}
                    open={openModuleId === module.id}
                    isCompleted={module.isCompleted}
                    onClick={() => {
                        handleToggle(module.id);
                    }}
                    videoSrc={module.videoSrc}
                    comment={module.comment}
                />
            ))}
        </div>
    );
};

export default ModuleList;
