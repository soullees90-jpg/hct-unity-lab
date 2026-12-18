using System;

// Pure, metre-scale inspection task. Also runs outside Unity for logic tests.
namespace Hct.G1
{
    public sealed class G1Task
    {
        public const int Limit = 16;
        public int Lane { get; private set; }
        public int Yaw { get; private set; }
        public int Barrier { get; private set; }
        public int Mask { get; private set; }
        public int Decisions { get; private set; }
        public int Errors { get; private set; }
        public int Target => Lane + Yaw - 1;
        public bool Blocked => Target == 1 && Lane == Barrier;
        public bool Success => Mask == 7;
        public bool Done => Success || Decisions >= Limit;
        public int Coverage => (Mask & 1) + ((Mask >> 1) & 1) + ((Mask >> 2) & 1);
        public float Score { get; private set; }
        public string Last { get; private set; }
        public int[] Spacing { get; } = new int[3];
        public bool Seen(int i) => (Mask & (1 << i)) != 0;

        public void Reset(int barrier, int lane, int reviewZone)
        {
            if (!Valid(lane) || !Valid(barrier) || reviewZone < -1 || reviewZone > 2)
                throw new ArgumentOutOfRangeException();
            Barrier = barrier;
            Lane = lane;
            Yaw = 1;
            Mask = Decisions = Errors = 0;
            Score = 0;
            Last = "Ready";
            for (int i = 0; i < 3; ++i) Spacing[i] = i == reviewZone ? 180 : 150;
        }

        // One-hot position, view direction, obstruction and three evidence flags.
        public float Feature(int i)
        {
            if (i < 0 || i >= 12) throw new ArgumentOutOfRangeException();
            if (i < 3) return Lane == i ? 1 : 0;
            if (i < 6) return Yaw == i - 3 ? 1 : 0;
            if (i < 9) return Barrier == i - 6 ? 1 : 0;
            return Seen(i - 9) ? 1 : 0;
        }

        static bool Valid(int v) => v >= 0 && v <= 2;
        public float Step(int a)
        {
            if (Done) throw new InvalidOperationException("Reset before another action.");
            if (a < 0 || a > 4) throw new ArgumentOutOfRangeException(nameof(a));
            Decisions++;
            float reward = -0.02f;
            bool invalid = false;
            if (a < 4)
            {
                int n = (a < 2 ? Lane : Yaw) + ((a % 2 == 0) ? -1 : 1);
                if (!Valid(n)) { invalid = true; Last = "Limit"; }
                else if (a < 2) { Lane = n; Last = "Move"; }
                else { Yaw = n; Last = "Turn"; }
            }
            else if (!Valid(Target)) { invalid = true; Last = "Off target"; }
            else if (Blocked) { invalid = true; Last = "Occluded"; }
            else if (Seen(Target)) { invalid = true; Last = "Duplicate"; }
            else
            {
                Mask |= 1 << Target;
                reward += 1;
                if (Success) reward += 2;
                Last = "Saved " + (char)('A' + Target);
            }
            if (invalid) { reward -= 0.20f; Errors++; }
            Score += reward;
            return reward;
        }
    }
}
