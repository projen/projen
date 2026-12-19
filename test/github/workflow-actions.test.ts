import { WorkflowActions } from "../../src/github/workflow-actions";
import { WorkflowSteps } from "../../src/github/workflow-steps";

test("uploadGitPatch defaults the artifact name to the patch file", () => {
  const [, upload] = WorkflowActions.uploadGitPatch({
    stepId: "diff",
    outputName: "changed",
    patchFile: "custom.patch",
  });

  expect(upload.with).toMatchObject({
    name: "custom.patch",
    path: "custom.patch",
  });
});

describe("WorkflowActions.checkoutWithPatch", () => {
  test("defaults artifact name and apply path to repo.patch", () => {
    const [checkout, download, apply] = WorkflowActions.checkoutWithPatch();

    expect(checkout.with).toBeUndefined();
    expect(download.with).toEqual({
      name: "repo.patch",
      path: "${{ runner.temp }}",
    });
    expect(apply.run).toBe(
      '[ -s ${{ runner.temp }}/repo.patch ] && git apply ${{ runner.temp }}/repo.patch || echo "Empty patch. Skipping."',
    );
  });

  test("defaults artifact name to patchFile when only patchFile is provided", () => {
    const [checkout, download, apply] = WorkflowActions.checkoutWithPatch({
      patchFile: "custom.patch",
    });

    expect(checkout.with).toBeUndefined();
    expect(download.with).toEqual({
      name: "custom.patch",
      path: "${{ runner.temp }}",
    });
    expect(apply.run).toBe(
      '[ -s ${{ runner.temp }}/custom.patch ] && git apply ${{ runner.temp }}/custom.patch || echo "Empty patch. Skipping."',
    );
  });

  test("uses custom artifactName for download while preserving default patchFile apply path", () => {
    const [checkout, download, apply] = WorkflowActions.checkoutWithPatch({
      artifactName: "repo-node-20.patch",
    });

    expect(checkout.with).toBeUndefined();
    expect(download.with).toEqual({
      name: "repo-node-20.patch",
      path: "${{ runner.temp }}",
    });
    expect(apply.run).toBe(
      '[ -s ${{ runner.temp }}/repo.patch ] && git apply ${{ runner.temp }}/repo.patch || echo "Empty patch. Skipping."',
    );
  });

  test("uses custom artifactName with separate patchFile without forwarding patch options to checkout", () => {
    const checkoutSpy = jest.spyOn(WorkflowSteps, "checkout");
    try {
      const [checkout, download, apply] = WorkflowActions.checkoutWithPatch({
        patchFile: "patches/custom.patch",
        artifactName: "mutation-patch-node-20",
        ref: "main",
        fetchDepth: 0,
      });

      expect(checkoutSpy).toHaveBeenCalledWith({
        with: {
          ref: "main",
          fetchDepth: 0,
        },
      });
      expect(checkout.with).toEqual({
        ref: "main",
        "fetch-depth": 0,
      });
      expect(download.with).toEqual({
        name: "mutation-patch-node-20",
        path: "${{ runner.temp }}",
      });
      expect(apply.run).toBe(
        '[ -s ${{ runner.temp }}/patches/custom.patch ] && git apply ${{ runner.temp }}/patches/custom.patch || echo "Empty patch. Skipping."',
      );
    } finally {
      checkoutSpy.mockRestore();
    }
  });
});

function createPullRequestWith(
  options: Partial<
    Parameters<typeof WorkflowActions.createPullRequest>[0]
  > = {},
) {
  const steps = WorkflowActions.createPullRequest({
    workflowName: "test-workflow",
    pullRequestTitle: "Test pull request",
    pullRequestDescription: "Test pull request description",
    ...options,
  });

  return steps[0].with;
}

describe("WorkflowActions.createPullRequest", () => {
  test("does not include add-paths or delete-branch by default", () => {
    const withOptions = createPullRequestWith();

    expect(withOptions?.["add-paths"]).toBeUndefined();
    expect(withOptions?.["delete-branch"]).toBeUndefined();
  });

  test("maps addPaths to newline-separated add-paths", () => {
    const withOptions = createPullRequestWith({
      addPaths: ["src/", "lib/"],
    });

    expect(withOptions?.["add-paths"]).toBe("src/\nlib/");
  });

  test("maps deleteBranch true to delete-branch", () => {
    const withOptions = createPullRequestWith({
      deleteBranch: true,
    });

    expect(withOptions?.["delete-branch"]).toBe(true);
  });

  test("preserves explicit deleteBranch false", () => {
    const withOptions = createPullRequestWith({
      deleteBranch: false,
    });

    expect(withOptions?.["delete-branch"]).toBe(false);
  });
});
