const User = require('../models/user');

module.exports = {
  validUsers: {
    standard: new User('standard_user', 'secret_sauce'),
    locked: new User('locked_out_user', 'secret_sauce'),
    problem: new User('problem_user', 'secret_sauce'),
    performance: new User('performance_glitch_user', 'secret_sauce'),
    error: new User('error_user', 'secret_sauce'),
    visual: new User('visual_user', 'secret_sauce')
  },

  invalidUsers: {
    wrongPassword: new User('standard_user', 'wrong_password'),
    randomUser: new User('not_exist', 'secret_sauce')
  }
};
