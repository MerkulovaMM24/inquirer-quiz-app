import inquirer from 'inquirer';

async function startQuiz() {
  console.log("Welcome to the Personal Quiz!");

  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'name',
      message: 'What is your full name?'
    },
    {
      type: 'list',
      name: 'mood',
      message: 'How are you feeling today?',
      choices: ['Happy', 'Tired', 'Excited', 'Bored']
    },
    {
      type: 'number',
      name: 'hours',
      message: 'How many hours do you usually spend online per day?'
    },
    {
      type: 'confirm',
      name: 'student',
      message: 'Are you currently a student?'
    },
    {
      type: 'checkbox',
      name: 'skills',
      message: 'Which skills do you have?',
      choices: ['Programming', 'Design', 'Gaming', 'Music']
    },
    {
      type: 'password',
      name: 'secret',
      message: 'Create a secret code:'
    },
    {
      type: 'editor',
      name: 'story',
      message: 'Write a short story about your day:'
    }
  ]);

  console.log("\n=== RESULTS ===");
  console.log(answers);
}

startQuiz();