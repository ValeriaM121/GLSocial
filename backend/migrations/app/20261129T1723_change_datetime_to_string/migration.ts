#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/9d91ae38dd08e23235e394b672c15b58a84121ca5462bc0467ad1ff9fe80e510/contract';
import endContract from '../../snapshots/9d91ae38dd08e23235e394b672c15b58a84121ca5462bc0467ad1ff9fe80e510/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/a51b4833fdaffe730572670ccc27dd89af7e0726ab3de7f428d21702d687cc15/contract';
import startContract from '../../snapshots/a51b4833fdaffe730572670ccc27dd89af7e0726ab3de7f428d21702d687cc15/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'Post',
        constraint: 'Post_authorId_fkey',
        kind: 'foreignKey',
      }),
      this.dropDefault({ schema: 'public', table: 'Post', column: 'id' }),
      this.dropIndex({ schema: 'public', table: 'Post', index: 'Post_authorId_idx_e47547ed' }),
      this.dropColumn({ schema: 'public', table: 'Post', column: 'authorId' }),
      this.dropDefault({ schema: 'public', table: 'User', column: 'id' }),
      this.createTable({
        schema: 'public',
        table: 'Movie',
        columns: [
          col('createdAt', 'text', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('genres', 'text[]', {
            notNull: true,
            default: lit([]),
            codecRef: { codecId: 'pg/text@1', many: true },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('overview', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('posterURL', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('releaseYear', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('runtime', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Movie_genres_elem_not_null_6dc02271',
            sql`array_position("genres", NULL) IS NULL`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'OnboardingShow',
        columns: [
          col('active', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('position', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('showId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'PasswordResetToken',
        columns: [
          col('createdAt', 'text', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('expiresAt', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('token', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'RefreshToken',
        columns: [
          col('createdAt', 'text', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('deviceName', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('expiresAt', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('lastUsedAt', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('revokedAt', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('tokenHash', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Show',
        columns: [
          col('OriginalTitle', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'text', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('createdBy', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('episodes', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('genres', 'text[]', {
            notNull: true,
            default: lit([]),
            codecRef: { codecId: 'pg/text@1', many: true },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isGL', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('overview', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('posterURL', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('releaseYear', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('seasons', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('source', 'text', {
            notNull: true,
            default: lit('TMDB'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('tmdbId', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Show_genres_elem_not_null_6dc02271',
            sql`array_position("genres", NULL) IS NULL`,
          ),
          checkExpression('Show_source_check_376304ea', sql`"source" IN ('TMDB', 'MANUAL')`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'WatchListMoviesItem',
        columns: [
          col('createdAt', 'text', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('movieId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('notes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('rating', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('PLANNED'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('updatedAt', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'WatchListMoviesItem_status_check_96b071fd',
            sql`"status" IN ('PLANNED', 'WATCHING', 'COMPLETED', 'DROPPED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'WatchListShowsItem',
        columns: [
          col('createdAt', 'text', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('notes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('rating', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('showId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('PLANNED'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('updatedAt', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'WatchListShowsItem_status_check_96b071fd',
            sql`"status" IN ('PLANNED', 'WATCHING', 'COMPLETED', 'DROPPED')`,
          ),
        ],
      }),
      this.addColumn({
        schema: 'public',
        table: 'Post',
        column: col('movieId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Post',
        column: col('showId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Post',
        column: col('spoiler', 'bool', {
          notNull: true,
          default: lit(false),
          codecRef: { codecId: 'pg/bool@1' },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('avatar', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('completedOnboarding', 'bool', {
          notNull: true,
          default: lit(false),
          codecRef: { codecId: 'pg/bool@1' },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('confirmPassword', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('googleID', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('password', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.setNotNull({ schema: 'public', table: 'Post', column: 'content' }),
      this.alterColumnType({ schema: 'public', table: 'Post', column: 'createdAt', type: 'text' }),
      this.alterColumnType({
        schema: 'public',
        table: 'Post',
        column: 'id',
        type: 'text',
        operationClass: 'widening',
      }),
      this.dropNotNull({ schema: 'public', table: 'Post', column: 'title' }),
      this.alterColumnType({ schema: 'public', table: 'Post', column: 'updatedAt', type: 'text' }),
      this.dropNotNull({ schema: 'public', table: 'Post', column: 'updatedAt' }),
      this.alterColumnType({ schema: 'public', table: 'User', column: 'createdAt', type: 'text' }),
      this.alterColumnType({
        schema: 'public',
        table: 'User',
        column: 'id',
        type: 'text',
        operationClass: 'widening',
      }),
      this.alterColumnType({ schema: 'public', table: 'User', column: 'updatedAt', type: 'text' }),
      this.dropNotNull({ schema: 'public', table: 'User', column: 'updatedAt' }),
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'Post',
        column: 'userId',
        type: 'text',
      }),
      this.addUnique({
        schema: 'public',
        table: 'OnboardingShow',
        constraint: 'OnboardingShow_showId_key',
        columns: ['showId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'PasswordResetToken',
        constraint: 'PasswordResetToken_token_key',
        columns: ['token'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'RefreshToken',
        constraint: 'RefreshToken_tokenHash_key',
        columns: ['tokenHash'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Show',
        constraint: 'Show_tmdbId_key',
        columns: ['tmdbId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_googleID_key',
        columns: ['googleID'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_username_key',
        columns: ['username'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'WatchListMoviesItem',
        constraint: 'WatchListMoviesItem_userId_movieId_key',
        columns: ['userId', 'movieId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'WatchListShowsItem',
        constraint: 'WatchListShowsItem_userId_showId_key',
        columns: ['userId', 'showId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PasswordResetToken',
        index: 'PasswordResetToken_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Post',
        index: 'Post_movieId_idx_8cb9f9db',
        columns: ['movieId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Post',
        index: 'Post_showId_idx_32b6b4ec',
        columns: ['showId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Post',
        index: 'Post_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'RefreshToken',
        index: 'RefreshToken_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'WatchListMoviesItem',
        index: 'WatchListMoviesItem_movieId_idx_8cb9f9db',
        columns: ['movieId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'WatchListMoviesItem',
        index: 'WatchListMoviesItem_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'WatchListShowsItem',
        index: 'WatchListShowsItem_showId_idx_32b6b4ec',
        columns: ['showId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'WatchListShowsItem',
        index: 'WatchListShowsItem_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'OnboardingShow',
        foreignKey: {
          name: 'OnboardingShow_showId_fkey',
          columns: ['showId'],
          references: { schema: 'public', table: 'Show', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PasswordResetToken',
        foreignKey: {
          name: 'PasswordResetToken_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Post',
        foreignKey: {
          name: 'Post_movieId_fkey',
          columns: ['movieId'],
          references: { schema: 'public', table: 'Movie', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Post',
        foreignKey: {
          name: 'Post_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'RefreshToken',
        foreignKey: {
          name: 'RefreshToken_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Post',
        foreignKey: {
          name: 'Post_showId_fkey',
          columns: ['showId'],
          references: { schema: 'public', table: 'Show', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'WatchListMoviesItem',
        foreignKey: {
          name: 'WatchListMoviesItem_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'WatchListMoviesItem',
        foreignKey: {
          name: 'WatchListMoviesItem_movieId_fkey',
          columns: ['movieId'],
          references: { schema: 'public', table: 'Movie', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'WatchListShowsItem',
        foreignKey: {
          name: 'WatchListShowsItem_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'WatchListShowsItem',
        foreignKey: {
          name: 'WatchListShowsItem_showId_fkey',
          columns: ['showId'],
          references: { schema: 'public', table: 'Show', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
