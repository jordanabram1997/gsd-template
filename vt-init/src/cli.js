#!/usr/bin/env node

const chalk = require('chalk');
const prompts = require('prompts');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// GitLab repository URL - update this with your actual GitLab repo
const GITLAB_REPO = 'gitlab.com/JordanAbram1997/vt-boilerplate';

async function main() {
  console.log(chalk.blue.bold('\n🚀 VT Init - Starter Template Setup\n'));

  const args = process.argv.slice(2);
  let projectName = args[0];

  if (!projectName) {
    const response = await prompts({
      type: 'text',
      name: 'value',
      message: 'What is your project name?',
      initial: 'my-vt-project',
      validate: (value) => {
        if (!value || value.trim().length === 0) {
          return 'Project name cannot be empty';
        }
        if (!/^[a-z0-9-]+$/i.test(value)) {
          return 'Project name can only contain letters, numbers, and hyphens';
        }
        if (fs.existsSync(value)) {
          return 'Directory already exists';
        }
        return true;
      }
    });

    if (!response.value) {
      console.log(chalk.red('❌ Setup cancelled'));
      process.exit(1);
    }

    projectName = response.value;
  }

  // Validate project name
  if (!/^[a-z0-9-]+$/i.test(projectName)) {
    console.log(chalk.red('❌ Project name can only contain letters, numbers, and hyphens'));
    process.exit(1);
  }

  if (fs.existsSync(projectName)) {
    console.log(chalk.red(`❌ Directory "${projectName}" already exists`));
    process.exit(1);
  }

  const targetDir = path.resolve(process.cwd(), projectName);

  try {
    console.log(chalk.yellow(`\n📥 Cloning template from GitLab...`));
    
    // Check if git is available
    try {
      execSync('git --version', { stdio: 'ignore' });
    } catch (error) {
      throw new Error('Git is not installed. Please install Git to use this tool.');
    }

    // Clone the repository with shallow clone (depth 1) for faster download
    const repoUrl = `https://${GITLAB_REPO}.git`;
    execSync(`git clone --depth 1 ${repoUrl} "${targetDir}"`, {
      stdio: 'inherit',
      cwd: process.cwd()
    });

    // Remove .git folder to make it a fresh project
    const gitDir = path.join(targetDir, '.git');
    if (fs.existsSync(gitDir)) {
      fs.rmSync(gitDir, { recursive: true, force: true });
    }

    console.log(chalk.green(`✅ Template downloaded successfully!`));
    console.log(chalk.blue(`\n📁 Project created at: ${targetDir}`));
    console.log(chalk.yellow(`\n📝 Next steps:`));
    console.log(chalk.white(`   cd ${projectName}`));
    console.log(chalk.white(`   npm install`));
    console.log(chalk.white(`   npm run dev\n`));

  } catch (error) {
    console.error(chalk.red(`\n❌ Error: ${error.message}`));
    
    if (error.message.includes('not found') || error.message.includes('404') || error.message.includes('does not exist')) {
      console.log(chalk.yellow(`\n💡 Make sure:`));
      console.log(chalk.white(`   1. The GitLab repository URL is correct: ${GITLAB_REPO}`));
      console.log(chalk.white(`   2. The repository is public or you have access`));
      console.log(chalk.white(`   3. Update GITLAB_REPO in src/cli.js if needed\n`));
    } else if (error.message.includes('Git is not installed')) {
      console.log(chalk.yellow(`\n💡 Please install Git from https://git-scm.com/downloads\n`));
    } else if (error.message.includes('authentication') || error.message.includes('permission denied')) {
      console.log(chalk.yellow(`\n💡 For private repositories, make sure:`));
      console.log(chalk.white(`   1. You have Git credentials configured`));
      console.log(chalk.white(`   2. You have access to the repository`));
      console.log(chalk.white(`   3. Or use SSH: Update GITLAB_REPO to use git@gitlab.com:... format\n`));
    }
    
    // Clean up on error
    if (fs.existsSync(targetDir)) {
      fs.rmSync(targetDir, { recursive: true, force: true });
    }
    
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(chalk.red(`\n❌ Unexpected error: ${error.message}`));
  process.exit(1);
});
