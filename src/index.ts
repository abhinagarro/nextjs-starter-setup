#!/usr/bin/env node

import fs from 'fs-extra';
import path from 'path';
import prompts from 'prompts';

import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

const __dirname = path.dirname(__filename);

async function init() {
  const response = await prompts({
    type: 'text',
    name: 'projectName',
    message: 'Project name?',
  });

  const projectName = response.projectName;
  
  if (!projectName) {
    console.log('Project name is required');

    process.exit(1);
  }

  const targetDir = path.join(
    process.cwd(),
    projectName,
  );

  const templateDir = path.join(
    __dirname,
    'templates/nextjs',
  );

  console.log('Template Dir:', templateDir);

  await fs.copy(templateDir, targetDir);

  console.log('');

  console.log(
    `✅ Enterprise app created: ${projectName}`,
  );

  console.log('');

  console.log(`cd ${projectName}`);

  console.log('npm install');

  console.log('npm run dev');
}

init();