#!/usr/bin/env node
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const path = __importStar(require("path"));
const generator_1 = require("./core/generator");
const program = new commander_1.Command();
program
    .name('resume-gen')
    .description('職務経歴書ジェネレーター')
    .version('1.0.0')
    .requiredOption('-p, --profile <path>', 'プロファイルYAMLファイルのパス')
    .option('-t, --template <path>', 'テンプレートHTMLファイルのパス', 'src/templates/default.html')
    .option('-o, --output <path>', '出力PDFファイルのパス', 'resume.pdf')
    .action(async (options) => {
    try {
        const profilePath = path.resolve(options.profile);
        const templatePath = path.resolve(options.template);
        const outputPath = path.resolve(options.output);
        console.log('プロファイル読み込み:', profilePath);
        console.log('テンプレート:', templatePath);
        await generator_1.Generator.generatePDF(profilePath, templatePath, outputPath);
    }
    catch (error) {
        console.error('エラー:', error);
        process.exit(1);
    }
});
program.parse(process.argv);
