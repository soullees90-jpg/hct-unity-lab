using UnityEngine;
using UnityEditor;
using UnityEditor.SceneManagement;
using Unity.MLAgents.Actuators;
using Unity.MLAgents.Policies;

namespace Hct.G1
{
    public static class G1InspectionBuilder
    {
        [MenuItem("HCT/G1/Create Inspection Scene")]
        public static void Build()
        {
            if (EditorApplication.isPlayingOrWillChangePlaymode) return;
            if (!EditorSceneManager.SaveCurrentModifiedScenesIfUserWantsTo()) return;
            var scene = EditorSceneManager.NewScene(NewSceneSetup.DefaultGameObjects, NewSceneMode.Single);
            var camera = Camera.main;
            camera.transform.position = new Vector3(2.9f, 2.4f, -4.0f);
            camera.transform.LookAt(new Vector3(0, 0.85f, 0.92f));
            camera.fieldOfView = 35f;
            camera.clearFlags = CameraClearFlags.SolidColor;
            camera.backgroundColor = new Color(0.75f, 0.83f, 0.92f);
            var root = new GameObject("G1 Inspector");
            var bp = root.AddComponent<BehaviorParameters>();
            bp.BehaviorName = "G1Inspector";
            bp.BrainParameters.VectorObservationSize = 12;
            bp.BrainParameters.ActionSpec = ActionSpec.MakeDiscrete(5);
            bp.BehaviorType = BehaviorType.HeuristicOnly;
            var agent = root.AddComponent<G1Inspector>();
            agent.MaxStep = 0;
            string path = AssetDatabase.GenerateUniqueAssetPath("Assets/HCT/G1Inspection.unity");
            EditorSceneManager.SaveScene(scene, path);
            Selection.activeGameObject = root;
            Debug.Log("Created " + path + ". Play for manual control. Switch to Default for PPO.");
        }
    }
}
