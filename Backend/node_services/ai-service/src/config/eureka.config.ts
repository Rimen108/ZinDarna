
import { Eureka } from "eureka-js-client";

const PORT = Number(process.env.PORT) || 3000;

export const eurekaClient = new Eureka({
    instance: {
        app: "AI-SERVICE",
        instanceId: `AI-SERVICE:localhost:${PORT}`,
        hostName: "localhost",
        ipAddr: "127.0.0.1",

        port: {
            "$": PORT,
            "@enabled": true
        },

        vipAddress: "AI-SERVICE",

        dataCenterInfo: {
            "@class": "com.netflix.appinfo.InstanceInfo$DefaultDataCenterInfo",
            name: "MyOwn"
        }
    },

    eureka: {
        host: "localhost",
        port: 8761,
        servicePath: "/eureka/apps/"
    }
});
