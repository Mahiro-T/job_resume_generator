#!/usr/bin/env node
import { Command } from 'commander';
import * as path from 'path';
import { Generator } from './core/generator';

const program = new Command();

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

      await Generator.generatePDF(profilePath, templatePath, outputPath);
    } catch (error) {
      console.error('エラー:', error);
      process.exit(1);
    }
  });

program.parse(process.argv);
