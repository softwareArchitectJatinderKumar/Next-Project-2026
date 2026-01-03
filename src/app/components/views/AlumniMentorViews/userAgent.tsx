"use client";

import { useEffect, useState } from "react";

interface Props {
    setDeviceType: (info: string) => void;
}

const UserAgentInfo = ({ setDeviceType }: Props) => {
    const [infoString, setInfoString] = useState<string>("");

    useEffect(() => {
        const sendUserInfo = async () => {
            const UAParser = require("ua-parser-js");
            const parser = new UAParser();
            const ua = parser.getResult();

            try {
                const ipResponse = await fetch("https://api.ipify.org?format=json");
                const ipData = await ipResponse.json();

                const userInfo = {
                    ip: ipData?.ip || "Unknown",
                    browser: ua.browser.name || "Unknown",
                    browserVersion: ua.browser.version || "Unknown",
                    os: ua.os.name || "Unknown",
                    osVersion: ua.os.version || "Unknown",
                    device: ua.device.type || "Desktop",
                };

                const combined = `IP: ${userInfo.ip} | Browser: ${userInfo.browser} ${userInfo.browserVersion} | OS: ${userInfo.os} ${userInfo.osVersion} | Device: ${userInfo.device}`;
                setInfoString(combined);
                setDeviceType(combined);

                await fetch("/api/log-user-info", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(userInfo),
                });
            } catch (error) {
            }
        };

        sendUserInfo();
    }, [setDeviceType]);
    return (
        null
    );
};

export default UserAgentInfo;
