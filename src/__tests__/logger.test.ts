import axios from 'axios';
import { BitgesellBlockchainSDK } from '../api';

jest.mock('axios');

const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('configured logger', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it.each([
    [
      'address',
      (sdk: BitgesellBlockchainSDK) =>
        sdk.address.getAddressBalance('bgl1test'),
    ],
    [
      'blockchain',
      (sdk: BitgesellBlockchainSDK) => sdk.blockchain.getBlockByHeight(1),
    ],
    [
      'mempool',
      (sdk: BitgesellBlockchainSDK) => sdk.mempool.getMempoolRecommendedFee(),
    ],
    [
      'transaction',
      (sdk: BitgesellBlockchainSDK) => sdk.tx.getTransactionByHash('txid'),
    ],
  ])(
    'uses SDKConfig.logger for %s request failures',
    async (_name, request) => {
      const error = new Error('request failed');
      const logger = jest.fn();
      mockedAxios.get.mockRejectedValueOnce(error);

      const sdk = new BitgesellBlockchainSDK({
        baseAPIURL: 'https://example.test/bgl',
        logger,
      });

      await request(sdk);

      expect(logger).toHaveBeenCalledWith(error);
    }
  );
});
