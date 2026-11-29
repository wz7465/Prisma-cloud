// @ts-check
import { appRoot } from "@prisma/composer";
import prismaCloudService from "./service.mjs";

export default appRoot("prisma-cloud", ({ provision }) => {
  provision(prismaCloudService, { id: "prismacloud" });
});
