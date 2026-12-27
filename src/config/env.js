
const requiredEnv = [
    'PORT',
    'MONGODB_URI',
    'JWT_SECRET'
];

const validateEnv = () => {
    const missingVariables = requiredEnv.filter(
        (key) => !process.env[key]
    );

    if (missingVariables.length > 0) {
        throw new Error(
            `Missing environment variables: ${missingVariables.join(', ')}`
        );
    }

    console.log('Environment variables validated successfully');
};

module.exports = validateEnv;
