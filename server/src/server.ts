import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import requestLogger from './middleware/logger.js';
import errorHandler from './middleware/error-handler.js';
import asyncHandler from './utils/async-handler.js';
import ApiResponse from './utils/api-response.js';
import ApiError from './utils/api-error.js';
import v1Router from './routes/v1/index.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger());

connectDB();

app.get(
	'/',
	asyncHandler(async (_req, res) => {
		res
			.status(200)
			.json(new ApiResponse(200, { health: '/health', api: '/api' }, 'Notes API'));
	})
);

app.get(
	'/health',
	asyncHandler(async (_req, res) => {
		res.status(200).json(new ApiResponse(200, { status: 'ok' }, 'Server running'));
	})
);

app.use('/api/v1', v1Router);

app.all(/.*/, (_req, _res, next) => {
	next(new ApiError(404, 'Route not found'));
});

app.use(errorHandler);

// Start
const PORT = process.env.PORT ? Number(process.env.PORT) :  3000;
app.listen(PORT, () => {
	console.log(`Server listening on http://localhost:${PORT}`);
});

export default app;

