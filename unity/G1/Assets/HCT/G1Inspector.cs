using UnityEngine;
using Unity.MLAgents;
using Unity.MLAgents.Sensors;
using Unity.MLAgents.Actuators;
using Unity.MLAgents.Policies;

namespace Hct.G1
{
    [RequireComponent(typeof(BehaviorParameters))]
    public sealed class G1Inspector : Agent
    {
        readonly G1Task task = new G1Task();
        BehaviorParameters behavior;
        G1View view;
        int pending = -1;
        bool busy;
        int evalIndex, wins;
        float nextDecision;
        string previous = "";
        bool Manual => behavior.BehaviorType == BehaviorType.HeuristicOnly;
        bool Evaluation => behavior.BehaviorType == BehaviorType.InferenceOnly;
        public override void Initialize()
        {
            behavior = GetComponent<BehaviorParameters>();
            view = new G1View(transform);
        }

        public override void OnEpisodeBegin()
        {
            pending = -1;
            busy = false;
            if (Manual) task.Reset(1, 1, 1);
            else if (Evaluation) task.Reset((evalIndex / 3) % 3, evalIndex % 3, 1);
            else task.Reset(Random.Range(0,3), Random.Range(0,3), Random.Range(-1,3));
            nextDecision = Time.time + (Evaluation ? 0.65f : 0f);
            view.Sync(task);
        }

        public override void CollectObservations(VectorSensor sensor)
        {
            for (int i = 0; i < 12; ++i) sensor.AddObservation(task.Feature(i));
        }

        // Decisions are requested explicitly. Do not attach DecisionRequester.
        void FixedUpdate()
        {
            if (busy || task.Done || (Evaluation && evalIndex >= 9)) return;
            if (Manual ? pending < 0 : Time.time < nextDecision) return;
            busy = true;
            RequestDecision();
        }

        public override void Heuristic(in ActionBuffers output)
        {
            var actions = output.DiscreteActions;
            actions[0] = Mathf.Clamp(pending, 0, 4);
        }

        public override void OnActionReceived(ActionBuffers actions)
        {
            busy = false;
            pending = -1;
            if (task.Done) return;
            AddReward(task.Step(actions.DiscreteActions[0]));
            view.Sync(task);
            nextDecision = Time.time + (Evaluation ? 0.6f : 0f);
            if (!task.Done || Manual) return;
            if (Evaluation)
            {
                if (task.Success) wins++;
                evalIndex++;
                previous = $"Trial {evalIndex}/9   P{task.Lane+1}   {task.Coverage}/3   Steps {task.Decisions}   Wins {wins}";
                Debug.Log($"G1_EVAL,barrier={task.Barrier+1},start={(evalIndex-1)%3+1},items={task.Coverage},steps={task.Decisions},errors={task.Errors},success={task.Success}");
                if (evalIndex >= 9) return;
            }
            else
            {
                var stats = Academy.Instance.StatsRecorder;
                stats.Add("Inspection/Success", task.Success ? 1f : 0f);
                stats.Add("Inspection/Coverage", task.Coverage / 3f);
                stats.Add("Inspection/InvalidActions", task.Errors);
                stats.Add("Inspection/Decisions", task.Decisions);
            }
            EndEpisode();
        }

        static readonly string[] Labels = {"Move L", "Move R", "Turn L", "Turn R", "Capture"};
        void OnGUI()
        {
            if (behavior == null || (!Manual && !Evaluation)) return;
            float scale = Mathf.Clamp(Screen.width / 840f, 0.45f, 1.8f);
            var saved = GUI.matrix;
            GUI.matrix = Matrix4x4.Scale(new Vector3(scale,scale,1));
            GUI.Box(new Rect(10,10,465,95), "");
            string aim = task.Target < 0 || task.Target > 2 ? "-" : ((char)('A'+task.Target)).ToString();
            GUI.Label(new Rect(20,15,450,24), $"G1    P{task.Lane+1}    Yaw {(task.Yaw-1)*26.565f:0.#}    Aim {aim}    Blocked from P{task.Barrier+1}");
            GUI.Label(new Rect(20,36,450,24), $"Actions {task.Decisions}/16    Reward {task.Score:0.00}    {task.Last}");
            string report = "";
            for (int i=0; i<3; i++) report += (char)('A'+i) + ": " + (!task.Seen(i) ? "--" : task.Spacing[i]+" mm"+(task.Spacing[i]>160 ? " *" : "")) + "     ";
            GUI.Label(new Rect(20,57,450,24),report);
            GUI.Label(new Rect(20,78,450,24),Evaluation ? previous : (task.Done ? (task.Success ? "Complete" : "Limit reached") : "* Review | teaching rule only"));
            if (Manual)
            {
                float y = Screen.height / scale - 50;
                GUI.enabled = !busy && !task.Done && pending < 0;
                for (int i=0;i<5;i++) if (GUI.Button(new Rect(10+i*93,y,89,38),Labels[i])) pending=i;
                GUI.enabled = !busy;
                if (GUI.Button(new Rect(485,y,90,38),"Reset")) EndEpisode();
                GUI.enabled = true;
            }
            GUI.matrix = saved;
        }
    }
}
