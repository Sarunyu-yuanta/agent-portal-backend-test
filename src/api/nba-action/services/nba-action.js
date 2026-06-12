'use strict';

/**
 * nba-action service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::nba-action.nba-action');
