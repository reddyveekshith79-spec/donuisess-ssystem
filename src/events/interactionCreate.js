import { handleCommands } from '../handlers/commandHandler.js';
import { handleComponents } from '../handlers/componentHandler.js';

export default {
  name: 'interactionCreate',
  async execute(interaction) {
    if (interaction.isChatInputCommand())
      return handleCommands(interaction);

    if (interaction.isButton() || interaction.isModalSubmit())
      return handleComponents(interaction);
  }
};
