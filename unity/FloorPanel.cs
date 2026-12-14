using UnityEngine;

public class FloorPanel : MonoBehaviour
{
    public HoistController hoist;

    private void OnGUI()
    {
        GUILayout.BeginArea(new Rect(16, 16, 180, 210), GUI.skin.box);
        GUILayout.Label("HOIST / FLOOR CALL");
        GUI.enabled = hoist != null;
        for (int floor = 3; floor >= 1; floor--)
        {
            if (GUILayout.Button(floor + "F", GUILayout.Height(36)))
                hoist.CallFloor(floor);
        }
        GUI.enabled = true;
        GUILayout.Label(hoist == null ? "Assign Hoist in Inspector" :
            $"Height: {hoist.transform.localPosition.y:F2} m");
        GUILayout.EndArea();
    }
}
