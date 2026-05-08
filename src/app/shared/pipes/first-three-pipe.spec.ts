import { FirstThreePipe } from './first-three-pipe';

describe('FirstThreePipe', () => {
  it('create an instance', () => {
    const pipe = new FirstThreePipe();
    expect(pipe).toBeTruthy();
  });
});
