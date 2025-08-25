import dayjs from 'dayjs';
import { ScheduledDeparture } from 'src/scheduled-departure/entities/scheduled-departure.entity';
import { ScheduledDepartureStatus } from 'src/scheduled-departure/enum/scheduled-departure-type.enum';
import { setSeederFactory } from 'typeorm-extension';

export default setSeederFactory(ScheduledDeparture, (faker) => {
  const scheduledDeparture = new ScheduledDeparture();
  scheduledDeparture.departureDate = dayjs(
    faker.date.between({
      from: '2024-01-01',
      to: '2026-01-01',
    }),
  ).format('YYYY-MM-DD');
  scheduledDeparture.departureTime = dayjs(
    faker.date.between({
      from: '2025-01-01T00:00:00',
      to: '2025-01-01T23:59:59',
    }),
  ).format('HH:mm:ss');
  scheduledDeparture.status = faker.helpers.arrayElement([
    ScheduledDepartureStatus.SCHEDULED,
    ScheduledDepartureStatus.CANCELLED,
    ScheduledDepartureStatus.FULL,
  ]);
  scheduledDeparture.totalCapacity = faker.number.int({ min: 1, max: 100 });
  scheduledDeparture.availableCapacity = faker.number.int({ min: 1, max: 100 });
  return scheduledDeparture;
});
