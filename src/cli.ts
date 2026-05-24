import { Command } from 'commander';

const program = new Command();
program.name('northwind').description('Northwind admin CLI');

program
  .command('orders:list')
  .description('list recent orders')
  .action(async () => {
    console.log('TODO: hit the api');
  });

program.parseAsync(process.argv);
