import { Given, When, Then } from "@cucumber/cucumber";
import { promises as fs } from "fs";
import { CustomWorld } from "../support/world.ts";
import { parseMaskToNumber } from "./helpers.ts";

Given(
  "создаю временный файл {string}",
  async function (this: CustomWorld, filename: string) {
    await this.createTempFile(filename);
  },
);

Given("создаю временный файл", async function (this: CustomWorld) {
  await this.createTempFile();
});

When(
  "выполняю chmod {string} на файле",
  async function (this: CustomWorld, modeStr: string) {
    const mode = parseInt(modeStr, 8);
    await fs.chmod(this.testFilePath, mode);
    this.currentAccess = this.modeToString(mode);
  },
);

When(
  "выполняю chmod {string} на файле с символьной нотацией",
  async function (this: CustomWorld, symMask: string) {
    const stat = await fs.stat(this.testFilePath);
    const currentMode = stat.mode;

    const newMode = parseMaskToNumber(currentMode, symMask);

    await fs.chmod(this.testFilePath, newMode);
    this.currentAccess = this.modeToString(newMode);
  },
);

Then(
  "права должны быть {string}",
  async function (this: CustomWorld, expectedStr: string) {
    const stat = await fs.stat(this.testFilePath);
    const actual = this.modeToString(stat.mode);

    if (actual !== expectedStr) {
      throw new Error(`Ожидалось ${expectedStr}, получено ${actual}`);
    }
  },
);

Then(
  "файл должен быть доступен для чтения",
  async function (this: CustomWorld) {
    try {
      await fs.readFile(this.testFilePath, "utf8");
    } catch (error) {
      throw new Error("Файл недоступен для чтения");
    }
  },
);

Then(
  "файл должен быть не доступен для чтения",
  async function (this: CustomWorld) {
    try {
      await fs.readFile(this.testFilePath, "utf8");
      throw new Error("Файл доступен для чтения, хотя не должен быть");
    } catch (error: any) {
      if (error.code !== "EACCES") {
        throw new Error(`Ожидалась ошибка EACCES, получена ${error.code}`);
      }
    }
  },
);
