import { Command } from 'commander';

const program = new Command();
program.name('northwind').description('Northwind admin CLI');

program
  .command('orders:list')
  .description('list recent orders')
  .action(async () => {
    console.log('TODO: hit the api');
  });

program
  .command('orders:cancel <orderId>')
  .description('cancel an order by id')
  .option('--reason <reason>', 'reason for cancellation', 'admin-cancel')
  .action(async (orderId, opts) => {
    console.log(`cancelling ${orderId} reason=${opts.reason}`);
    // TODO: confirm with the user before issuing the destructive call
  });

program.parseAsync(process.argv);
