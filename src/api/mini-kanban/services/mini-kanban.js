'use strict';

/**
 * mini-kanban service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::mini-kanban.mini-kanban');
